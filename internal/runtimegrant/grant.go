package runtimegrant

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"time"

	usage "github.com/domainry/domainry-usage/sdk"
)

const (
	minimumTTL = 5 * time.Minute
	maximumTTL = 24 * time.Hour
)

var ErrInvalid = errors.New("invalid runtime grant")

type Claims struct {
	GrantID   string      `json:"grant_id"`
	TenantID  string      `json:"tenant_id"`
	Scope     usage.Scope `json:"scope"`
	Audience  string      `json:"audience"`
	ExpiresAt time.Time   `json:"expires_at"`
}

type Issuer struct {
	key []byte
	now func() time.Time
}

func New(key []byte) (*Issuer, error) {
	if len(key) < 32 {
		return nil, errors.New("runtime grant signing key must be at least 32 bytes")
	}
	return &Issuer{key: append([]byte(nil), key...), now: func() time.Time { return time.Now().UTC() }}, nil
}

func LoadSigningKey(path string, allowDevelopmentCreate bool) ([]byte, error) {
	path = strings.TrimSpace(path)
	if path == "" {
		return nil, errors.New("runtime grant signing key file is required")
	}
	content, err := os.ReadFile(path)
	if err == nil {
		information, statErr := os.Stat(path)
		if statErr != nil {
			return nil, statErr
		}
		if information.Mode().Perm()&0o037 != 0 {
			return nil, errors.New("runtime grant signing key file must not be writable by its group or accessible by others")
		}
		decoded, decodeErr := base64.StdEncoding.DecodeString(strings.TrimSpace(string(content)))
		if decodeErr != nil || len(decoded) != 32 {
			return nil, errors.New("runtime grant signing key file must contain one base64-encoded 32-byte key")
		}
		return decoded, nil
	}
	if !errors.Is(err, os.ErrNotExist) || !allowDevelopmentCreate {
		return nil, err
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return nil, err
	}
	key := make([]byte, 32)
	if _, err := rand.Read(key); err != nil {
		return nil, err
	}
	temporary := path + ".new"
	if err := os.WriteFile(temporary, []byte(base64.StdEncoding.EncodeToString(key)+"\n"), 0o600); err != nil {
		return nil, err
	}
	if err := os.Rename(temporary, path); err != nil {
		return nil, err
	}
	return key, nil
}

func (i *Issuer) Issue(request usage.RuntimeGrantRequest) (usage.RuntimeGrant, error) {
	request.TenantID = strings.TrimSpace(request.TenantID)
	request.Audience = strings.TrimSpace(request.Audience)
	request.Scope.OrganizationID = strings.TrimSpace(request.Scope.OrganizationID)
	request.Scope.UserID = strings.TrimSpace(request.Scope.UserID)
	request.Scope.Role = strings.TrimSpace(request.Scope.Role)
	request.Scope.WorkspaceID = strings.TrimSpace(request.Scope.WorkspaceID)
	request.Scope.ModelID = strings.TrimSpace(request.Scope.ModelID)
	ttl := time.Duration(request.TTLSeconds) * time.Second
	if request.TenantID == "" || request.Audience == "" || request.Scope.UserID == "" || request.Scope.Role == "" || request.Scope.WorkspaceID == "" || request.Scope.ModelID == "" || ttl < minimumTTL || ttl > maximumTTL {
		return usage.RuntimeGrant{}, ErrInvalid
	}
	identifier := make([]byte, 18)
	if _, err := rand.Read(identifier); err != nil {
		return usage.RuntimeGrant{}, err
	}
	grantID := "runtime_grant_" + base64.RawURLEncoding.EncodeToString(identifier)
	claims := Claims{
		GrantID: grantID, TenantID: request.TenantID, Scope: request.Scope,
		Audience: request.Audience, ExpiresAt: i.now().Add(ttl),
	}
	payload, err := json.Marshal(claims)
	if err != nil {
		return usage.RuntimeGrant{}, err
	}
	encoded := base64.RawURLEncoding.EncodeToString(payload)
	token := "domainry_usage_grant_v1." + encoded + "." + base64.RawURLEncoding.EncodeToString(i.sign(encoded))
	return usage.RuntimeGrant{GrantID: grantID, Audience: claims.Audience, Token: token, ExpiresAt: claims.ExpiresAt}, nil
}

func (i *Issuer) Authenticate(token string) (Claims, bool) {
	parts := strings.Split(strings.TrimSpace(token), ".")
	if len(parts) != 3 || parts[0] != "domainry_usage_grant_v1" {
		return Claims{}, false
	}
	signature, err := base64.RawURLEncoding.DecodeString(parts[2])
	if err != nil || !hmac.Equal(signature, i.sign(parts[1])) {
		return Claims{}, false
	}
	payload, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil {
		return Claims{}, false
	}
	var claims Claims
	if json.Unmarshal(payload, &claims) != nil || claims.GrantID == "" || claims.TenantID == "" || claims.Audience == "" || !claims.ExpiresAt.After(i.now()) {
		return Claims{}, false
	}
	return claims, true
}

func (i *Issuer) sign(payload string) []byte {
	mac := hmac.New(sha256.New, i.key)
	_, _ = mac.Write([]byte("domainry-usage-runtime-grant\x00"))
	_, _ = mac.Write([]byte(payload))
	return mac.Sum(nil)
}
