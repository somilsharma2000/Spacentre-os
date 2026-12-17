# Production Readiness & DevOps Specification

**Status:** Target controls; no production environment or deployment verified.

## Environments and CI/CD
Separate local/dev/staging/production databases, storage, OAuth apps, webhook endpoints and secrets. No production data in dev without anonymization. Protect main; require PR review. CI includes format, lint, typecheck, unit/integration tests, build, migration checks, secret/dependency/license scans and SAST. Run E2E/concurrency before release. Promote the same immutable artifact. Record commit, approver, test evidence and rollback/forward-fix plan.

## Secrets and supply chain
Managed secrets, least privilege, rotation/revocation, pinned dependencies, lockfile review, SBOM/license policy and restricted CI permissions. Never commit .env, tokens, customer exports or production logs.

## Database and recovery
Encrypted automated backups and PITR where supported. Owner-approved RPO/RTO must be defined; do not invent. Restore into an isolated environment on a recurring schedule and retain evidence. Test migrations, restore, replay and reconciliation. Monitor storage, connections, locks, slow queries and backup age.

## Observability
Health/readiness endpoints; structured redacted logs; metrics/traces; alerts for 5xx, latency, DB saturation, failed logins, webhook lag, queue age/depth, DLQ growth, backup failure, payment mismatch and token expiry. Every alert needs severity, owner and runbook.

## Security operations
MFA owner/admin; access reviews/offboarding; rate limits/WAF as appropriate; TLS/encryption; private DB networking; webhook signature/replay checks; upload validation/scanning; incident response and postmortem; vulnerability scans and independent penetration test before broad launch.

## Deployment and continuity
Staging smoke tests; controlled pilot; feature flags; backward-compatible migrations; rollback/forward-fix; post-deploy smoke tests for login, booking, checkout, messages and reports. Manual booking/payment fallback during outage; reconcile after recovery. AI/provider failure must not stop core operations.

## Go-live blockers
Critical/high security issue; failed booking/payment concurrency; no tested restore; missing sensitive-action audit; consent/opt-out gap; no queue retry/DLQ; no provider fallback; unverified tax/invoice rules; no owner acceptance/training; no incident owner or rollback plan.