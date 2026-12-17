# Architecture Baseline

**Status:** Proposed architecture; no implementation commitment until technical discovery.

## Candidate stack
- Web/admin/customer portal: Next.js + React + TypeScript.
- Backend: NestJS modular monolith, REST/OpenAPI.
- Data: PostgreSQL; Prisma is a candidate ORM.
- Media: object storage such as Cloudflare R2 or equivalent.
- Background work: durable queue/outbox pattern; select Redis/BullMQ or managed queue only after workload and hosting assessment.
- Auth: secure server sessions, MFA for owner/admin, RBAC and resource-level authorization.
- Observability: structured logs, metrics, traces, error reporting and alerting.
- CI/CD: staging, migration checks, automated tests, protected main branch and rollback procedure.

## Architecture principles
1. One transactional source of truth for bookings, payments and entitlements.
2. Modular boundaries inside a modular monolith first; split services only with measured need.
3. Business rules execute server-side; frontend availability is advisory.
4. Use transactional outbox for reliable downstream jobs.
5. All external webhooks are authenticated, idempotent, replay-safe and observable.
6. Adapters isolate provider-specific contracts.
7. AI tools call domain services; never grant arbitrary SQL or unrestricted shell access.
8. No credentials in code or logs.

## Core modules
Identity & Access; Customer; CRM/Leads; Catalog; Scheduling; Resource Allocation; Front Desk; POS; Payments; Ledger/Finance; Entitlements; Inventory; Workforce; Marketing; Content; Communications; Integrations; Automation; AI Orchestration; Reporting; Audit.

## Key patterns
- Explicit state machines for appointments, payments, refunds, package entitlements and publishing jobs.
- Optimistic concurrency or row locks where needed; database constraints for invariants.
- Idempotency keys for commands and webhook event IDs for provider events.
- Versioned business rules and price/tax effective dates.
- Append-only audit/financial movement records; corrections through reversal entries.
- Tenant isolation is not required now, but business/location scoping should not be hardcoded in a way that prevents future evolution.

## Decisions still required
Hosting region, data residency, database provider, backup provider, queue provider, email/SMS/WhatsApp vendors, payment provider, monitoring, budget and expected load.
