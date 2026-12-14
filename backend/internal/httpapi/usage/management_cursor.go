package usage

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

const managementCursorVersion = "usage-management-cursor-v1"
const policyCursorPrefix = "usage-policy-cursor-v1\x00"

type managementCursor struct {
	Version  string               `json:"version"`
	Scope    domain.DataScopeKind `json:"scope"`
	Resource string               `json:"resource"`
	FromMS   int64                `json:"from_ms"`
	ToMS     int64                `json:"to_ms"`
	BeforeMS int64                `json:"before_ms"`
	BeforeID string               `json:"before_id"`
}

func encodePolicyCursor(afterID string) (string, error) {
	if !domain.ValidIdentity(afterID) {
		return "", errors.New("policy cursor is invalid")
	}
	return base64.RawURLEncoding.EncodeToString([]byte(policyCursorPrefix + afterID)), nil
}

func decodePolicyCursor(encoded string) (string, error) {
	if encoded == "" || len(encoded) > 512 {
		return "", errors.New("policy cursor is invalid")
	}
	payload, err := base64.RawURLEncoding.DecodeString(encoded)
	if err != nil || len(payload) > 384 || !bytes.HasPrefix(payload, []byte(policyCursorPrefix)) {
		return "", errors.New("policy cursor is invalid")
	}
	afterID := string(bytes.TrimPrefix(payload, []byte(policyCursorPrefix)))
	if !domain.ValidIdentity(afterID) {
		return "", errors.New("policy cursor is invalid")
	}
	return afterID, nil
}

func encodeManagementCursor(scope domain.DataScopeKind, resource string, value domain.TimeRange, beforeAt time.Time, beforeID string) (string, error) {
	cursor := managementCursor{
		Version: managementCursorVersion, Scope: scope, Resource: resource,
		FromMS: value.From.UTC().UnixMilli(), ToMS: value.To.UTC().UnixMilli(),
		BeforeMS: beforeAt.UTC().UnixMilli(), BeforeID: beforeID,
	}
	if err := cursor.validate(scope, resource, value); err != nil {
		return "", err
	}
	payload, err := json.Marshal(cursor)
	if err != nil {
		return "", err
	}
	return base64.RawURLEncoding.EncodeToString(payload), nil
}

func decodeManagementCursor(encoded string, scope domain.DataScopeKind, resource string, value domain.TimeRange) (domain.Page, error) {
	if encoded == "" || len(encoded) > 2048 {
		return domain.Page{}, errors.New("management cursor is invalid")
	}
	payload, err := base64.RawURLEncoding.DecodeString(encoded)
	if err != nil || len(payload) > 1536 {
		return domain.Page{}, errors.New("management cursor is invalid")
	}
	decoder := json.NewDecoder(bytes.NewReader(payload))
	decoder.DisallowUnknownFields()
	var cursor managementCursor
	if err := decoder.Decode(&cursor); err != nil {
		return domain.Page{}, errors.New("management cursor is invalid")
	}
	if err := decoder.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		return domain.Page{}, errors.New("management cursor is invalid")
	}
	if err := cursor.validate(scope, resource, value); err != nil {
		return domain.Page{}, err
	}
	return domain.Page{BeforeAt: time.UnixMilli(cursor.BeforeMS).UTC(), BeforeID: cursor.BeforeID}, nil
}

func (cursor managementCursor) validate(scope domain.DataScopeKind, resource string, value domain.TimeRange) error {
	if cursor.Version != managementCursorVersion || cursor.Scope != scope || cursor.Resource != resource ||
		cursor.FromMS != value.From.UTC().UnixMilli() || cursor.ToMS != value.To.UTC().UnixMilli() ||
		cursor.BeforeMS <= 0 || cursor.BeforeID == "" {
		return errors.New("management cursor scope is invalid")
	}
	page := domain.Page{Limit: 1, BeforeAt: time.UnixMilli(cursor.BeforeMS).UTC(), BeforeID: cursor.BeforeID}
	return page.Validate()
}
