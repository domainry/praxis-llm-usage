#!/usr/bin/env bash
set -euo pipefail

repository_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
backend_root="$repository_root/backend"

if [[ -e "$repository_root/go.mod" || -e "$repository_root/go.sum" || -d "$repository_root/cmd" || -d "$repository_root/internal" ]]; then
  echo "root Go module or source tree is forbidden; use backend/" >&2
  exit 1
fi
if [[ ! -f "$backend_root/go.mod" || ! -f "$backend_root/go.sum" || ! -f "$backend_root/cmd/runtime/main.go" || ! -d "$backend_root/internal" ]]; then
  echo "backend module, runtime entry, or internal source is missing" >&2
  exit 1
fi
if find "$repository_root" -path '*/node_modules' -prune -o \( -name go.work -o -name vendor \) -print | grep -q .; then
  echo "go.work and vendored dependency source are forbidden" >&2
  exit 1
fi
module_count="$(find "$repository_root" -name go.mod -not -path '*/node_modules/*' | wc -l | tr -d ' ')"
if [[ "$module_count" != "1" ]]; then
  echo "exactly one Go module is required" >&2
  exit 1
fi
if grep -Eq '^[[:space:]]*replace([[:space:](]|$)' "$backend_root/go.mod"; then
  echo "local or remote replace directives are forbidden" >&2
  exit 1
fi
if ! grep -Eq '^[[:space:]]*github\.com/domainry/praxis-identity-sdk[[:space:]]+v[0-9]+\.[0-9]+\.[0-9]+$' "$backend_root/go.mod" ||
  rg -n 'github\.com/domainry/praxis-identity/(runtimeidentity|serviceidentity|securefile)' "$backend_root" --glob '*.go' >/dev/null; then
  echo "released Praxis Identity SDK dependency is required; Identity service packages are forbidden" >&2
  exit 1
fi
identity_client="$backend_root/internal/composition/identityclient/client.go"
legacy_identity_sources="$(rg -l 'IDENTITY_(SERVICE_ACCESS_TOKEN|TENANT_ID)' "$backend_root" --glob '*.go' --glob '!*_test.go' | LC_ALL=C sort || true)"
if [[ "$legacy_identity_sources" != "$identity_client" ]] ||
  ! grep -Fq 'praxis-llm-usage forbids static Identity service credentials' "$identity_client" ||
  ! grep -Fq 'praxis-llm-usage requires a global Identity application binding' "$identity_client"; then
  echo "legacy Identity credentials may only exist as fail-closed startup rejection" >&2
  exit 1
fi
if ! grep -Eq '^[[:space:]]*github\.com/domainry/domainry-monitoring-sdk[[:space:]]+v0\.2\.10$' "$backend_root/go.mod"; then
  echo "released Domainry Monitoring SDK v0.2.30 must be a direct dependency" >&2
  exit 1
fi
while IFS= read -r directory; do
  case "$(basename "$directory")" in
    cmd|internal) ;;
    *)
      echo "unexpected backend directory: $directory" >&2
      exit 1
      ;;
  esac
done < <(find "$backend_root" -mindepth 1 -maxdepth 1 -type d | LC_ALL=C sort)
while IFS= read -r file; do
  case "$(basename "$file")" in
    go.mod|go.sum|model.json) ;;
    *)
      echo "unexpected backend file: $file" >&2
      exit 1
      ;;
  esac
done < <(find "$backend_root" -mindepth 1 -maxdepth 1 -type f | LC_ALL=C sort)
if [[ ! -f "$repository_root/frontend/src/project-client.ts" || -e "$repository_root/frontend/src/api.ts" ]]; then
  echo "one function-oriented project-client.ts is required" >&2
  exit 1
fi
if rg -n 'export class [A-Za-z0-9_]*Client|new [A-Za-z0-9_]*Client' "$repository_root/frontend/src" --glob '*.{ts,tsx}' >/dev/null; then
  echo "frontend client classes are forbidden" >&2
  exit 1
fi
if rg -n '<(button|input|select|textarea)\b' "$repository_root/frontend/src" --glob '*.tsx' --glob '!**/components/ui/**' >/dev/null; then
  echo "raw interactive controls outside shared UI primitives are forbidden" >&2
  exit 1
fi
if rg -n '^[[:space:]]*Method[[:space:]]+string|validManagementMethod|case "(GET|POST|HEAD|PUT|PATCH|DELETE|OPTIONS)"' \
  "$backend_root/internal/domain/usageledger/management_security.go" >/dev/null; then
  echo "management security methods must use the typed ManagementMethod boundary" >&2
  exit 1
fi
management_authorization_bindings="$(grep -c 'principal.TenantID, principal.SubjectID, principal.AuthorizationRevision' "$backend_root/internal/handlers/usageledger/management.go")"
if [[ "$management_authorization_bindings" != "3" ]]; then
  echo "every Usage management command digest must bind actor and authorization revision" >&2
  exit 1
fi
if [[ ! -f "$backend_root/internal/domain/usagemonitoring/model.go" ||
  ! -f "$backend_root/internal/runtimebindings/usagemonitoring/provider.go" ||
  ! -f "$backend_root/internal/runtimebindings/usagemonitoring/recorder.go" ||
  ! -f "$backend_root/internal/httpapi/usagemonitoring/routes.go" ||
  ! -f "$backend_root/internal/runtimebindings/usageledger/sql_monitoring.go" ]]; then
  echo "usage Source Owner monitoring vertical slice is incomplete" >&2
  exit 1
fi
monitoring_routes="$backend_root/internal/httpapi/usagemonitoring/routes.go"
monitoring_provider="$backend_root/internal/runtimebindings/usagemonitoring/provider.go"
monitoring_recorder="$backend_root/internal/runtimebindings/usagemonitoring/recorder.go"
monitoring_source="$backend_root/internal/runtimebindings/usageledger/sql_monitoring.go"
monitoring_model="$backend_root/internal/domain/usagemonitoring/model.go"
if ! rg -q 'snapshotCaller[[:space:]]*=[[:space:]]*"praxis-monitoring"' "$monitoring_routes" ||
  ! rg -q 'metricsCaller[[:space:]]*=[[:space:]]*"praxis-prometheus-scraper"' "$monitoring_routes" ||
  ! rg -q 'authorize\(metricsCaller, metricsGrant, routes\.metrics\)' "$monitoring_routes" ||
  ! rg -q 'authorize\(snapshotCaller, snapshotGrant, routes\.snapshot\)' "$monitoring_routes"; then
  echo "usage monitoring routes must keep snapshot and metrics on exact, separate service identities" >&2
  exit 1
fi
if ! rg -q 'routes\.installationHost\(\)' "$monitoring_routes" ||
  ! rg -q 'func NewInstallationProvider\(' "$monitoring_provider" ||
  ! rg -q 'ReadUsageInstallationMonitoring\(' "$monitoring_source" ||
  ! rg -q 'func \(recorder \*Recorder\) InstallationSnapshot\(' "$monitoring_recorder"; then
  echo "usage metrics must aggregate identifier-free installation facts through the installation provider" >&2
  exit 1
fi
if rg -n 'Labels?[[:space:]]*:|tenant(_id)?[=:]|user(_id)?[=:]|request(_id)?[=:]|model[=:]' \
  "$backend_root/internal/runtimebindings/usagemonitoring" --glob '*.go' --glob '!*_test.go' >/dev/null; then
  echo "usage monitoring must not publish tenant, user, request, or model labels" >&2
  exit 1
fi
if rg -n 'slog\.(Error|Warn|Info|Debug)\([^\n]*(err|error)' "$backend_root/cmd" --glob '*.go' >/dev/null; then
  echo "runtime logs must not serialize raw error chains" >&2
  exit 1
fi
GOWORK=off go run "$repository_root/scripts/quality/backend-domain-predicate-gate.go" --project "$backend_root"

