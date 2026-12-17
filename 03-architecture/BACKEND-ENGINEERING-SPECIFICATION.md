# Backend Engineering Specification

**Status:** Target specification; no implementation started.

## Architecture
Use a modular monolith first. Domain modules: Identity/Access, Business Configuration, Customer, CRM/Leads, Catalog, Workforce, Rooms/Equipment, Scheduling, Front Desk, POS, Payments, Finance/Ledger, Packages/Memberships, Inventory, Procurement, Marketing, Website/CMS/SEO, Communications, Reputation, Social/Content, Automation, Integrations, AI Orchestration, Reporting, Audit/Compliance, Platform Operations.

Each module owns its domain rules and persistence boundary. Cross-module writes go through commands or domain events, not direct table mutation by unrelated modules.

## API standards
- Version APIs under /api/v1; publish OpenAPI from actual implementation.
- Every endpoint documents actor, exact permission, request/response schema, validation, transaction boundary, idempotency, audit event, downstream event, errors, rate limits and PII classification.
- Use DTO allowlists, reject unsafe fields, bounded pagination and stable error codes.
- Use UTC instants plus configured IANA business timezone. Never rely on server timezone.
- Require idempotency keys for booking confirmation, payment, refund, entitlement redemption and retry-prone commands.
- Webhooks require signature verification, replay window, provider event dedupe and schema validation.

## Transactions and events
Atomic database transactions are required for appointment/resource allocation, payment/ledger transition, entitlement debit and stock movement. Use a transactional outbox for reminders, confirmations, review requests, social publishing, follow-ups and analytics. Never call external providers inside long-running DB transactions.

## Data integrity
PostgreSQL is the candidate transactional source of truth. Use foreign keys, unique/check/exclusion constraints, exact decimal or integer minor units for money, append-only ledger and stock movements, effective-dated price/tax rules, concurrency/version fields and audited corrections. Critical booking/payment reads cannot rely on stale cache.

## Authorization
Deny by default. Enforce RBAC plus object-level checks in backend services. Separate view/create/update/approve/refund/export/delete/configure permissions. Staff see only assigned work and minimum customer data. AI inherits the initiating actor's permissions and cannot elevate them.

## Reliability
Bounded timeouts, transient-only retries, exponential backoff with jitter, provider rate-limit handling, circuit breakers, durable queue, dead-letter recovery and reconciliation for ambiguous provider outcomes. AI/provider outage must not stop booking, checkout or front desk.

## Observability
Correlation ID, actor, business scope and operation on every request/job. Structured redacted logs; latency/error/saturation metrics; queue depth/age; webhook lag; payment exceptions; backup age; audit for privileged actions. Never log passwords, tokens, full payment credentials or unnecessary sensitive notes.

## Required tests
Unit, real-PostgreSQL integration, concurrency, API contract, permission matrix, idempotency/replay, worker crash/restart, webhook reorder, migrations, load, security, restore and rollback tests.

## Decisions still open
Hosting region/provider, PostgreSQL provider/version, ORM, queue backend, Redis need, object storage, messaging vendors, payment provider, monitoring, retention, budget and expected load. No stack component is production-approved until evidence and owner signoff.