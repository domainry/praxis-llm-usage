package databasehost

import (
	"context"
	"errors"
	"path/filepath"
	"strings"
	"testing"
)

func TestMigrationCoordinatorDetectsReplayDriftAndDirtyState(t *testing.T) {
	host, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "usage.db")})
	if err != nil {
		t.Fatal(err)
	}
	defer host.Close()
	coordinator, err := NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	calls := 0
	apply := func(context.Context) error { calls++; return nil }
	if err := coordinator.ApplyOwnedMigration(t.Context(), "usageledger", 1, "baseline", "checksum-a", apply); err != nil {
		t.Fatal(err)
	}
	if err := coordinator.ApplyOwnedMigration(t.Context(), "usageledger", 1, "baseline", "checksum-a", apply); err != nil || calls != 1 {
		t.Fatalf("replay calls=%d error=%v", calls, err)
	}
	if err := coordinator.ApplyOwnedMigration(t.Context(), "usageledger", 1, "baseline", "checksum-b", apply); err == nil || !strings.Contains(err.Error(), "checksum_drift") {
		t.Fatalf("drift error=%v", err)
	}

	dirtyHost, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "dirty.db")})
	if err != nil {
		t.Fatal(err)
	}
	defer dirtyHost.Close()
	dirtyCoordinator, _ := NewMigrationCoordinator(dirtyHost)
	if err := dirtyCoordinator.ApplyOwnedMigration(t.Context(), "usageledger", 1, "baseline", "checksum-a", func(context.Context) error { return errors.New("sensitive database detail") }); err == nil || strings.Contains(err.Error(), "sensitive") {
		t.Fatalf("failed migration error=%v", err)
	}
	if err := dirtyCoordinator.ApplyOwnedMigration(t.Context(), "usageledger", 1, "baseline", "checksum-a", apply); err == nil || !strings.Contains(err.Error(), "migration.dirty") {
		t.Fatalf("dirty state error=%v", err)
	}
}

func TestMigrationCoordinatorOnlyExposesExplicitSafeFailureCode(t *testing.T) {
	host, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "safe.db")})
	if err != nil {
		t.Fatal(err)
	}
	defer host.Close()
	coordinator, err := NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	err = coordinator.ApplyOwnedMigration(t.Context(), "usageledger", 1, "baseline", "checksum-a", func(context.Context) error {
		return testSafeMigrationFailure("create_table.usage_invocations")
	})
	if err == nil || !strings.Contains(err.Error(), "create_table.usage_invocations") || strings.Contains(err.Error(), "sensitive") {
		t.Fatalf("safe migration error=%v", err)
	}
}

type testSafeMigrationFailure string

func (failure testSafeMigrationFailure) Error() string { return "sensitive database detail" }

func (failure testSafeMigrationFailure) SafeMigrationCode() string { return string(failure) }
