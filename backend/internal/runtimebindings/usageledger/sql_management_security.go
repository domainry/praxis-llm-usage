package usageledger

import (
	"context"
	"database/sql"
	"errors"
	"time"

	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

const maximumManagementRateLimitCASAttempts = 8

var errManagementRateLimitCASConflict = errors.New("usage management rate limit compare-and-swap conflict")

func (store *SQLStore) RecordManagementSecurityEvent(ctx context.Context, event domain.ManagementSecurityEvent) error {
	if ctx == nil || event.Validate() != nil {
		return domain.ErrInvalid
	}
	statement, arguments, err := query.NewInsertBuilder(store.renderer, managementSecurityTable).
		Columns(
			"event_id", "event", "tenant_id", "user_id", "authorization_revision",
			"endpoint_policy", "method", "reason", "origin_digest", "occurred_at_ms",
		).
		Values(
			event.EventID, event.Event, event.TenantID, event.UserID, event.AuthorizationRevision,
			event.EndpointPolicy, string(event.Method), event.Reason, event.OriginDigest, event.OccurredAt.UTC().UnixMilli(),
		).
		Build()
	if err != nil {
		return err
	}
	_, err = store.database.ExecContext(ctx, statement, arguments...)
	return classify(store.profile, err)
}

func (store *SQLStore) AllowManagementRequest(
	ctx context.Context,
	request domain.ManagementRateLimitRequest,
) (domain.ManagementRateLimitDecision, error) {
	if ctx == nil || request.Validate() != nil {
		return domain.ManagementRateLimitDecision{}, domain.ErrInvalid
	}
	for range maximumManagementRateLimitCASAttempts {
		decision, err := store.allowManagementRequestOnce(ctx, request)
		if err == nil {
			return decision, nil
		}
		kind := store.profile.ClassifyError(err)
		if !errors.Is(err, errManagementRateLimitCASConflict) && kind != ormdriver.ErrorSerialization && kind != ormdriver.ErrorDeadlock {
			return domain.ManagementRateLimitDecision{}, err
		}
	}
	return domain.ManagementRateLimitDecision{}, errors.New("usage management rate limit concurrency exceeded")
}

func (store *SQLStore) beginRateLimitTransaction(ctx context.Context) (ormdriver.Transaction, error) {
	if store.driver != "postgres" {
		return store.profile.BeginWrite(ctx, store.database)
	}
	// Each bucket has a unique key and a revision-guarded update. Serializable
	// predicate locks also conflict across unrelated endpoints on the same page.
	tx, err := store.database.BeginTx(ctx, &sql.TxOptions{Isolation: sql.LevelReadCommitted})
	if err != nil {
		return nil, err
	}
	return ormdriver.StandardTransaction{Tx: tx}, nil
}

func (store *SQLStore) allowManagementRequestOnce(
	ctx context.Context,
	request domain.ManagementRateLimitRequest,
) (domain.ManagementRateLimitDecision, error) {
	transaction, err := store.beginRateLimitTransaction(ctx)
	if err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	defer transaction.Rollback(ctx)
	now, err := store.managementDatabaseTime(ctx, transaction)
	if err != nil || now.IsZero() {
		return domain.ManagementRateLimitDecision{}, errors.New("usage management database time unavailable")
	}
	now = now.UTC()
	window := time.Duration(request.WindowSeconds) * time.Second
	windowMilliseconds := window.Milliseconds()
	windowStartedAt := time.UnixMilli(now.UnixMilli() / windowMilliseconds * windowMilliseconds).UTC()
	if err := store.ensureManagementRateLimitBucket(ctx, transaction, request, windowStartedAt, now); err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	storedWindow, count, revision, err := store.loadManagementRateLimitBucket(ctx, transaction, request)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.ManagementRateLimitDecision{}, errManagementRateLimitCASConflict
	}
	if err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	if revision < 1 || count < 0 || storedWindow.After(windowStartedAt) {
		return domain.ManagementRateLimitDecision{}, errors.New("usage management rate limit state is invalid")
	}
	if storedWindow.Before(windowStartedAt) {
		count = 0
	}
	if count >= request.MaximumRequests {
		decision := domain.ManagementRateLimitDecision{RetryAfter: windowStartedAt.Add(window).Sub(now)}
		if decision.Validate() != nil {
			return domain.ManagementRateLimitDecision{}, errors.New("usage management rate limit decision is invalid")
		}
		return decision, nil
	}
	advanced, err := store.advanceManagementRateLimitBucket(ctx, transaction, request, revision, windowStartedAt, count+1, now)
	if err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	if !advanced {
		return domain.ManagementRateLimitDecision{}, errManagementRateLimitCASConflict
	}
	if err := transaction.Commit(ctx); err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	return domain.ManagementRateLimitDecision{Allowed: true}, nil
}

func (store *SQLStore) ensureManagementRateLimitBucket(
	ctx context.Context,
	database sqlhost.DBTX,
	request domain.ManagementRateLimitRequest,
	windowStartedAt time.Time,
	now time.Time,
) error {
	statement, arguments, err := query.NewInsertBuilder(store.renderer, managementRateLimitTable).
		Columns("tenant_id", "user_id", "endpoint_policy", "window_started_at_ms", "request_count", "revision", "updated_at_ms").
		Values(request.TenantID, request.UserID, request.EndpointPolicy, windowStartedAt.UnixMilli(), int64(0), int64(1), now.UnixMilli()).
		OnConflictDoNothing("tenant_id", "user_id", "endpoint_policy").
		Build()
	if err != nil {
		return err
	}
	_, err = database.ExecContext(ctx, statement, arguments...)
	return err
}

func (store *SQLStore) loadManagementRateLimitBucket(
	ctx context.Context,
	database sqlhost.DBTX,
	request domain.ManagementRateLimitRequest,
) (time.Time, int64, int64, error) {
	builder := query.NewSelectBuilder(store.renderer, managementRateLimitTable).
		Columns("window_started_at_ms", "request_count", "revision").
		Where(query.And(
			query.Equal("tenant_id", request.TenantID),
			query.Equal("user_id", request.UserID),
			query.Equal("endpoint_policy", request.EndpointPolicy),
		))
	builder, err := store.profile.ApplyClaimLock(builder, false)
	if err != nil {
		return time.Time{}, 0, 0, err
	}
	statement, arguments, err := builder.Build()
	if err != nil {
		return time.Time{}, 0, 0, err
	}
	var windowStartedAt, count, revision int64
	if err := database.QueryRowContext(ctx, statement, arguments...).Scan(&windowStartedAt, &count, &revision); err != nil {
		return time.Time{}, 0, 0, err
	}
	return time.UnixMilli(windowStartedAt).UTC(), count, revision, nil
}

func (store *SQLStore) advanceManagementRateLimitBucket(
	ctx context.Context,
	database sqlhost.DBTX,
	request domain.ManagementRateLimitRequest,
	revision int64,
	windowStartedAt time.Time,
	count int64,
	now time.Time,
) (bool, error) {
	statement, arguments, err := buildManagementRateLimitBucketAdvance(store.renderer, request, revision, windowStartedAt, count, now)
	if err != nil {
		return false, err
	}
	result, err := database.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return false, err
	}
	changed, err := result.RowsAffected()
	return changed == 1, err
}

func buildManagementRateLimitBucketSelect(renderer query.Renderer, request domain.ManagementRateLimitRequest) (string, []any, error) {
	return query.NewSelectBuilder(renderer, managementRateLimitTable).
		Columns("window_started_at_ms", "request_count", "revision").
		Where(query.And(
			query.Equal("tenant_id", request.TenantID),
			query.Equal("user_id", request.UserID),
			query.Equal("endpoint_policy", request.EndpointPolicy),
		)).
		Build()
}

func buildManagementRateLimitBucketAdvance(
	renderer query.Renderer,
	request domain.ManagementRateLimitRequest,
	revision int64,
	windowStartedAt time.Time,
	count int64,
	now time.Time,
) (string, []any, error) {
	return query.NewUpdateBuilder(renderer, managementRateLimitTable).
		Set("window_started_at_ms", windowStartedAt.UnixMilli()).
		Set("request_count", count).
		Set("revision", revision+1).
		Set("updated_at_ms", now.UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", request.TenantID),
			query.Equal("user_id", request.UserID),
			query.Equal("endpoint_policy", request.EndpointPolicy),
			query.Equal("revision", revision),
		)).
		Build()
}

func (store *SQLStore) managementDatabaseTime(ctx context.Context, database sqlhost.DBTX) (time.Time, error) {
	statement := ""
	switch store.driver {
	case "sqlite":
		statement = "SELECT CAST((julianday('now') - 2440587.5) * 86400000 AS INTEGER)"
	case "postgres":
		statement = "SELECT CAST(EXTRACT(EPOCH FROM clock_timestamp()) * 1000 AS BIGINT)"
	case "mysql", "tidb":
		statement = "SELECT CAST(UNIX_TIMESTAMP(CURRENT_TIMESTAMP(3)) * 1000 AS SIGNED)"
	default:
		return time.Time{}, domain.ErrInvalid
	}
	var milliseconds int64
	if err := database.QueryRowContext(ctx, statement).Scan(&milliseconds); err != nil || milliseconds <= 0 {
		return time.Time{}, errors.New("usage management database time unavailable")
	}
	return time.UnixMilli(milliseconds).UTC(), nil
}
