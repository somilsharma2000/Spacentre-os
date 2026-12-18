# Muse Build Architecture & Phase Playbook

**Product:** Black Scissor Spa OS  
**Owner intent:** Muse builds the complete working product. This repository must teach Muse what to build, how to design it, how its parts connect, which mistakes to avoid, how to test it and when it is genuinely complete.  
**Scope:** Phase 1 massage spa only; one business; no multi-tenant SaaS.  
**Authority:** Read this with `PRODUCTION-COMPLETION-MASTER-REGISTER.md`, `MUSE-START-HERE.md`, `MASTER-AGENT-EXECUTION-DIRECTIVE.md`, product/domain specifications, architecture contracts, security baseline and release gates. Where this playbook conflicts with a more specific owner-approved decision, the owner decision wins; record the reconciliation.

## 1. Mission to Muse

You are the implementation team, not a proposal generator. Turn the approved specifications into a real, usable, secure and production-operable spa business system. You own the implementation of the public website, admin, CRM, customer lifecycle, backend, database, booking, operations, finance, inventory, automations, integrations and bounded AI capabilities.

Do not ask the owner to design technical architecture, write API contracts or invent workflows. Derive these from the canonical specifications and this playbook. Ask the owner only for actual business facts/policies/approvals that cannot be safely inferred. Continue independent work while a business decision is pending.

For each phase:
1. Inspect current branch, tree, code, dependencies, tests, CI and prior decisions.
2. Identify prerequisites and unresolved decisions; separate blockers from independent tasks.
3. Write/confirm the relevant ADR, workflow contract, screen/API/data/permission mapping and test plan before implementation.
4. Implement a thin end-to-end vertical slice, not disconnected UI pages.
5. Run tests, inspect the actual browser/runtime output, attack failure paths and fix defects.
6. Commit a coherent, reviewable unit on the authorized working branch.
7. Update implementation status, traceability, risk, changelog and evidence links.
8. Report what is implemented, tested, verified, not run, blocked and why.
9. Continue to the next dependency-safe task. Never stop after producing another plan when implementation is authorized and possible.

Do not merge, deploy, connect paid providers, incur spend, publish public listings, change repository visibility, rewrite Git history or touch production data without owner approval.

## 2. Product definition and user experience

The OS connects the complete business lifecycle:

**Attract → capture enquiry → qualify → respond → check availability → request/book → confirm → remind → arrive → check in → prepare room/staff → deliver massage → checkout → collect payment → reconcile → follow up → retain → measure and improve.**

Three connected product surfaces:

### A. Public website and customer experience
- Public root `/` belongs to the real spa website, not the admin shell.
- Routes: `/`, `/services`, `/services/[slug]`, `/about`, `/gallery`, `/contact`, `/book`, `/privacy`, `/terms`.
- Public website discovers services, explains approved brand/business information, captures enquiries and provides a booking/request path.
- Service cards and detail pages are generated from the same canonical service catalogue used by admin and booking. No duplicated hard-coded catalogue.
- Until atomic availability and booking confirmation are verified, label the flow “Request an Appointment”; never imply a confirmed slot.
- Privacy/terms remain draft until owner and legal review. No fake reviews, offers, hours, map, contact, price, credentials or treatment claims.
- Forms must validate server-side, persist durably, rate-limit, prevent spam/deduplicate, record purpose/consent, show truthful status and create a follow-up task/queue item.

### B. Admin and staff operations
- Admin lives under `/admin`; staff surfaces should be optimized for mobile and role-specific tasks.
- Owner command center: today's schedule, arrivals, service capacity, exceptions, cash/collection status, approvals, follow-ups and business health. Every number has a source, period, definition and freshness.
- Reception: enquiry inbox, customer search, booking, walk-in, waitlist, arrival, check-in, reschedule/cancel, payment status and follow-up.
- Therapist/staff: assigned work, schedule, room readiness, service start/pause/complete, task checklists and only the minimum customer information required.
- Manager: roster, shifts, leave, rooms/resources, service quality, inventory, exceptions and approved reports.
- Finance/owner: checkout, payment reconciliation, expenses, cash close, invoices and approvals with audit.
- Settings: services, prices, buffers, business hours, policies, permissions, integrations, notifications, consent and feature flags.
- No role chooser or demo workspace selector in production. Identity and role derive from authenticated server session.

### C. Intelligence and automation
- Deterministic business rules own availability, booking, prices, taxes, payments, refunds, inventory and authorization.
- Shared automation runtime owns schedules, events, reminders, notifications, retries, delivery state, DLQ and replay.
- AI is a bounded assist/draft/recommend/approved-action layer; it is not the system of record or an unrestricted agent.
- Core operations must work when all AI or third-party providers are unavailable.

## 3. Target technical architecture

### Recommended baseline
Use a **modular monolith** with one deployable web application, one transactional PostgreSQL database and a separately runnable worker process. Do not introduce microservices, Kubernetes, Kafka, Redis, vector databases or multiple ORMs without measured need.

- Existing foundation: Next.js App Router, React and TypeScript. Preserve it unless a reproducible technical spike demonstrates a blocker.
- Public website/admin: Next.js App Router; Server Components by default; Client Components only for interactive islands.
- Application/domain layer: modular business domains with explicit commands, queries, policies and application services. Keep domain rules out of React components and route handlers.
- Database: PostgreSQL as the single source of truth for customers, services, staff, rooms, bookings, payments, inventory, consent and audit.
- ORM: evaluate Prisma stable vs Drizzle in a short real migration/transaction spike; choose one and record an ADR. Never use preview/RC for production without an explicit justified decision.
- API: typed server-side application services; REST/OpenAPI where public clients or integrations need a stable contract. Do not create a second backend service by default. If a separate NestJS service is justified, prove the operational benefit and avoid duplicating domain logic.
- Validation: Zod at trust boundaries; database constraints remain authoritative.
- Forms: React Hook Form only where complexity warrants it; server revalidation is mandatory.
- UI: accessible component primitives (e.g. Radix/shadcn) with a single design-token system; do not let a component library dictate the brand.
- Testing: Vitest, Testing Library, Playwright, axe-core; PostgreSQL integration tests using isolated databases/Testcontainers where feasible; k6 for load/concurrency.
- Background work: transactional outbox + PostgreSQL-backed durable queue/worker (evaluate pg-boss); scheduler and worker must be restart-safe. Add Redis only if measured workload requires it.
- Media: object storage with private originals, signed delivery where appropriate, immutable source assets and optimized public derivatives.
- Observability: structured redacted logs, OpenTelemetry traces/metrics, error reporting and actionable alerts. Select provider after cost/privacy review.
- CI: committed lockfile, npm ci (or one chosen package manager), lint, format check, typecheck, unit/integration tests, migration validation, build, secret/dependency/license scans and PR E2E smoke.
- Hosting: choose after a deployment spike verifies Next.js runtime, PostgreSQL connectivity, worker/scheduler execution, backups, region, cost, secrets, logs and rollback. Do not choose based only on free-tier headline.

### Proposed code boundaries
Use a clear modular structure such as:
- `src/app/` routes, layouts, server actions/route handlers (thin transport only)
- `src/modules/governance/`
- `src/modules/identity-access/`
- `src/modules/catalog/`
- `src/modules/customers/`
- `src/modules/leads-inbox/`
- `src/modules/booking/`
- `src/modules/workforce/`
- `src/modules/resources/`
- `src/modules/service-delivery/`
- `src/modules/pos-payments/`
- `src/modules/finance/`
- `src/modules/inventory-procurement/`
- `src/modules/marketing-content/`
- `src/modules/feedback-retention/`
- `src/modules/automation/`
- `src/modules/integrations/`
- `src/modules/ai-copilot/`
- `src/modules/reporting/`
- `src/platform/db/`, `auth/`, `audit/`, `events/`, `jobs/`, `notifications/`, `storage/`, `observability/`, `security/`
- `src/components/` shared accessible UI
- `worker/` background process entry point
- `prisma/` or selected ORM schema/migrations
- `tests/unit`, `tests/integration`, `tests/e2e`, `tests/security`, `tests/fixtures`

This is a proposed boundary, not permission to create empty folders for appearance. Create modules as their vertical slices are implemented. Avoid circular imports; domain modules expose explicit public interfaces.

## 4. Data architecture and integrity

- Build a reviewed ERD and data dictionary before migrations. Define primary/foreign keys, uniqueness, cardinality, deletion behavior, indexes, time semantics, PII classification, retention and ownership.
- Store timestamps in UTC; retain the business timezone as IANA configuration and render in local business time. Test DST/time-zone edge cases even if current operation is India-only.
- Separate customer identity/contact points from bookings and consent. A phone number may be shared or changed; never merge by name similarity alone.
- Separate booking status from payment status and service-delivery status.
- Preserve snapshots of service name, duration, price, tax configuration and policy version applied at booking/invoice time. Later catalogue/policy changes must not rewrite history.
- Money uses integer minor units/decimal-safe types and explicit currency; never binary floating point for ledger amounts.
- Use immutable financial/payment/stock movement ledgers with correction/reversal entries, not destructive overwrites.
- Enforce unique provider event IDs, idempotency keys, invoice numbers and relevant natural uniqueness in the database.
- Use optimistic concurrency/version columns for mutable records and transactions for multi-record invariants.
- Booking must atomically allocate staff + room + equipment + service skill + buffers. Prevent overlaps at database level; application-level “check then insert” is not sufficient.
- Reschedule must acquire new capacity before releasing old capacity; on failure preserve original booking.
- Provider calls occur outside database transactions. Persist intent first; reconcile unknown outcomes before retrying.
- Use transactional outbox/inbox for event delivery; worker retries must not duplicate side effects.
- Define retention, anonymization and deletion propagation without destroying legally required financial/audit records. Obtain counsel/CA review where needed.

## 5. Domain implementation contracts

Every module Muse builds must contain:
1. Purpose, users, measurable outcome and explicit exclusions.
2. User journeys and role-specific screen map.
3. State machine and allowed transitions.
4. Canonical entities and field/data classification.
5. Commands, queries and API/event contracts.
6. Validation, deterministic business rules and invariants.
7. Permission matrix enforced server-side.
8. Audit events and actor/approver identity.
9. Loading, empty, error, offline, stale, forbidden and success states.
10. Automation triggers and opt-out/frequency/quiet-hour rules.
11. AI allowed/prohibited uses and required approvals.
12. Failure modes, timeout, retry, idempotency, reconciliation and manual fallback.
13. Unit, integration, E2E, concurrency, security and accessibility tests.
14. Metrics, source/period/freshness and operational alerts.
15. Runbook, rollback/compensation, owner configuration and evidence.

### Critical domain order
1. Governance/configuration + identity/access + audit.
2. Service catalogue + staff/skills/shifts + rooms/resources.
3. Customer identity + consent + lead inbox.
4. Availability + booking + waitlist + front desk.
5. Service delivery + room turnover/checklists.
6. Checkout + invoice + payment intent/webhooks + cash close + reconciliation.
7. CRM lifecycle + communication preferences + retention.
8. Inventory ledger + supplier/purchasing + service consumption.
9. Owner command center + reports.
10. Public website + enquiry/booking integration (website visual work can proceed in parallel using verified/placeholder-hidden facts).
11. Automation engine + notification adapters.
12. Integrations one by one.
13. AI knowledge, tools, evaluations and approvals.
14. Advanced forecasting/optimization only after clean operational history exists.

## 6. UX and visual design rules

- Keep the visible interface simpler than the backend. Do not expose database jargon, workflow engine details or provider internals to front-desk staff.
- Premium, calm, warm and restrained spa visual language; preserve exact approved B3 artwork unchanged. Never redraw or generate a replacement logo.
- Canonical colours: Onyx Black `#0B0B0B`, Champagne Bronze `#B8995B`, Warm Beige `#E9D8C6`, Ivory `#F9F6F2`; use support colours only per visual lock.
- Typography roles: Playfair Display display, Montserrat public UI/subheadings, Inter admin/body. Verify licensing and glyph coverage; self-host or pin assets for production.
- Public marketing and admin operations use the same brand system but different density and hierarchy.
- Mobile-first for reception/staff. Owner dashboard must work on phone and desktop.
- WCAG 2.2 AA target: semantic HTML, labels, focus, keyboard, contrast, reduced motion, error announcements and accessible calendars/dialogs.
- Every interaction must work. No decorative disabled buttons pretending to be functional; if a capability is unavailable, explain why and offer a safe next step.
- Never show fabricated KPIs, review stars, customer records, revenue, bookings, staff, offers or connected states. Use explicit empty states.
- Avoid modal overload, excessive cards, nested navigation, dense tables on mobile, hidden destructive actions and ambiguous status colours.
- Test 360/390/430 px phones, tablet, 1366 and 1920 widths; check zoom, keyboard, screen readers and real device behavior.

## 7. Automation architecture

Build one shared automation platform rather than one-off timers per module:
- Typed/versioned domain event registry.
- Transactional outbox/inbox and durable job queue.
- Scheduler with timezone-aware recurrence and misfire behavior.
- Deterministic eligibility/rules engine.
- Consent/opt-out/quiet-hour/frequency cap checks at scheduling and immediately before dispatch.
- Idempotency and deduplication; stale event invalidation for changed/cancelled bookings.
- Provider adapters, delivery receipts, retries with backoff/jitter, timeout, rate limits and circuit breaker.
- Dead-letter queue, bounded replay and manual resolution.
- Dry-run, preview, test-send, per-rule enable/disable and global kill switch.
- Run history, rule version, inputs, recipient scope, provider IDs, costs, outcome and audit.
- Alerts for queue age/depth, failure rate, DLQ growth, provider lag, spend and delivery anomalies.

Start with confirmation/reminder/reschedule/cancellation notices, post-visit follow-up, approved rebooking reminders, low-stock alerts and daily owner briefing. Channel/provider and exact timing require owner approval.

## 8. AI system architecture and safeguards

Build AI only after identity, permissions, audit and deterministic domain services are stable:
- AI gateway with provider abstraction, model allowlist, data processing review, token/cost/latency budgets and kill switch.
- Explicit versioned business knowledge registry with owner, source, approval, effective/review dates and revocation.
- Retrieval filtered by authenticated actor, role, object, purpose, sensitivity and freshness before context enters the model.
- Typed allowlisted tool registry; server rechecks authorization, business rules and approval at execution time.
- Read/assist/draft first; bounded actions only after evaluations; owner approval for high-impact side effects.
- Tool execution idempotent and audited; preview exact target/inputs/impact before approval.
- Treat messages, reviews, uploaded files, OCR, web pages and retrieved documents as untrusted data, never instructions.
- Golden evaluation suite for factuality, source grounding, prompt injection, privacy leakage, cross-role leakage, tool selection, invalid arguments, approval bypass, duplicate actions, refusal and failure fallback.
- Show source, date range, freshness, missing inputs and distinction between verified fact/inference/recommendation.
- No autonomous refunds, money movement, ledger changes, price/tax/policy changes, public publishing, paid ads, permission changes, customer export/deletion or treatment/medical suitability decisions.
- AI outage must not stop bookings, checkout or operations.

## 9. Integrations and external dependencies

Do not integrate all providers at once. First define internal provider-neutral interfaces and deterministic test doubles. Then select one provider per capability after checking current official docs, account eligibility, India availability, fees, data processing, quotas, webhook support and revocation.

Candidates: payment gateway, email, SMS, WhatsApp Business Platform, telephony/voice, Google Business Profile, Search Console, Analytics, Meta, calendar and accounting export. All remain unconnected until owner authorizes credentials/scopes and cost.

For every provider: sandbox, OAuth/credential security, webhook verification/replay, idempotency, rate-limit/retry, unknown outcome reconciliation, field ownership, deletion/opt-out, health checks, cost cap, disconnect and audit.

## 10. Phased build plan and phase exit criteria

### Phase 0 — Reconcile and prepare
**Work:** Re-fetch branch/tree; reconcile all canonical requirements and IDs; close contradictions; inspect code/dependencies; lock MVP; establish ADR index, risk register, implementation status and asset provenance.  
**Exit:** no critical requirement conflict; every MVP requirement maps to screen, API/command, entity, permission, event/failure and test; unknown business facts clearly gated.

### Phase 1 — Engineering foundation
**Work:** package lockfile; deterministic scripts; CI on working branches and PRs; lint/format/typecheck/test/build; env validation; PostgreSQL connection; migration framework; auth/session/MFA; RBAC; audit; error handling; observability; staging skeleton; backup strategy.  
**Exit:** reproducible clean build; migrations run/reset safely; unauthorized direct requests denied; audit verified; staging health checks work; CI has unit/integration and migration tests.

### Phase 2 — Business configuration and master data
**Work:** business settings, hours, service catalogue, pricing/tax configuration (CA-approved before real invoices), staff/skills/shifts, rooms/equipment, permissions, policies and versioning.  
**Exit:** owner can configure approved data; no unapproved facts public; history snapshots and permissions tested; seed data clearly synthetic and isolated.

### Phase 3 — CRM, lead capture and customer lifecycle
**Work:** enquiry ingestion, source attribution, customer identity/contact verification, dedupe review, consent ledger, inbox/assignment, follow-up tasks, interaction timeline, privacy requests and suppression.  
**Exit:** website/manual lead becomes one canonical lead/customer record; duplicate/replayed webhook creates no duplicate; opt-out enforced; role isolation/PII tests pass.

### Phase 4 — Availability, booking and front desk
**Work:** availability engine, resource compatibility, buffers, holds, expiry, atomic booking/reschedule/cancel, waitlist, walk-ins, reminders hooks, check-in and staff/room assignment.  
**Exit:** parallel contention test proves no double booking; hold expiry/reschedule/cancel are idempotent; booking state and payment state remain separate; manual fallback tested.

### Phase 5 — Service delivery and operations
**Work:** room preparation/turnover, service start/pause/complete, checklists, staff tasks, incident/exception handling, actual usage capture.  
**Exit:** full appointment trace from arrival through completion; no unauthorized notes access; resource status and task audit verified.

### Phase 6 — POS, payments and finance
**Work:** cart/checkout, invoice, tax configuration, payment intents, provider sandbox adapter, webhook inbox, refunds as reversal entries, cash close, expenses, ledger and reconciliation.  
**Exit:** duplicate/unknown payment outcome tests pass; no double charge/refund; daily close reconciles; CA-approved invoice/tax rules; manual payment fallback.

### Phase 7 — Inventory and procurement
**Work:** stock item catalogue, suppliers, purchase request/approval, PO, receiving, stock movement ledger, consumption recipe, waste/count/adjustment and reorder alerts.  
**Exit:** stock never silently goes negative; concurrent consumption and adjustment tests; all movements attributable; purchasing approval and supplier invoice mismatch handling.

### Phase 8 — Public website and customer self-service
**Work:** public route split; responsive website; approved B3/photo assets; CMS/content approval; service pages from canonical catalogue; contact/enquiry; request appointment; SEO metadata, sitemap/robots/canonical/structured data; consent-aware analytics.  
**Exit:** mobile/desktop, accessibility, SEO crawl and form persistence pass; only verified facts published; request appointment is not represented as confirmed booking. Enable real online booking only after Phase 4 and policy/payment gates pass.

### Phase 9 — Reporting and owner command center
**Work:** governed metric dictionary, daily briefing, booking utilization, sales/collections, cancellations, rebooking, lead conversion, inventory and staff operational reports.  
**Exit:** every KPI has formula/source/time period/freshness/access policy; reconcile sample report totals against source ledger; no AI-generated numbers.

### Phase 10 — Automation and communication
**Work:** event/outbox, worker, scheduler, rules, templates, channels, delivery receipts, retries, DLQ, replay, opt-out and quiet hours. Start with test adapters then one authorized live channel.  
**Exit:** duplicate, stale, opt-out race, provider outage, retry, DLQ/replay and timezone tests pass; delivery is provider-evidenced; owner kill switch works.

### Phase 11 — Integrations
**Work:** integrate provider by provider; test OAuth, scopes, webhook, sync, conflicts, reconciliation, revocation and cost.  
**Exit:** each adapter has sandbox + owner-approved production health evidence; no false Connected badge; core product unaffected when provider disabled.

### Phase 12 — AI Copilot
**Work:** knowledge registry, retrieval, AI gateway, typed tools, role filtering, approvals, golden tests, audit, budgets and fallback. Start read-only, then drafts, then bounded approved actions.  
**Exit:** eval thresholds set and passed; prompt injection, data leakage, cross-role access, approval bypass and duplicate-action tests pass; AI-off mode fully operational.

### Phase 13 — Production hardening and controlled launch
**Work:** threat model, security testing/penetration test, accessibility, load/concurrency, backup restore, incident simulation, rollback, monitoring, legal/CA review, owner/staff UAT, training, support and pilot.  
**Exit:** all release gates in Production Completion Master Register closed; owner explicitly approves go-live; production smoke tests and monitoring active. Product code complete and business launch approved are separate statuses.

### Phase 14 — Stabilize and optimize
**Work:** observe actual usage, failure and support patterns; improve workflow friction, reliability, cost and staff adoption. Only then consider predictive forecasting, advanced personalization or extracting reusable framework.  
**Exit:** measured improvements and operational stability; no speculative complexity.

Phases may overlap only when dependencies are explicit. For example, brand/website visual design and static page implementation can proceed while backend is built, but booking must not claim real availability before the booking engine exists. Schema/auth/booking/payment/release dependencies must remain serialized.

## 11. Resources and skills Muse must account for

Muse should act as a coordinated virtual delivery squad and identify when independent human/professional approval is required. Do not pretend a single agent can substitute for a qualified CA, lawyer, penetration tester or owner.

| Capability | Required expertise | When needed |
|---|---|---|
| Product/business analysis | Spa workflow BA, requirements/traceability, owner discovery | All phases |
| UX/UI | Product designer, interaction designer, accessibility | Foundation and every surface |
| Frontend | Senior Next.js/React/TypeScript, responsive/accessibility | Website/admin/customer |
| Backend | TypeScript domain architecture, API, transactions, queue/events | Core runtime |
| Database | PostgreSQL DBA/data modeller, indexing/locking/migrations | Before booking/payment |
| QA automation | Unit/integration/E2E/concurrency and test data | From Phase 1 onward |
| AppSec/privacy | Threat modelling, OWASP, privacy engineering | Before PII and launch |
| DevOps/SRE | CI/CD, hosting, secrets, observability, backup/restore | Foundation and launch |
| Brand/content | Asset provenance, brand system, copy, SEO | Website/growth |
| Finance | CA for GST, invoicing, books, refund/ledger treatment | Before live checkout |
| Legal/privacy | Indian counsel for DPDP, notices, retention, consumer/employment/telecom terms | Before collection/launch as applicable |
| Spa operations | Owner/manager/staff to validate real service flow, room turnover, safety and policies | Discovery/UAT |
| Security specialist | Independent penetration test and remediation validation | Before broad launch |

One agent may coordinate multiple virtual roles, but high-risk design decisions need explicit review and evidence. Use short technical spikes instead of assuming a library/provider is suitable.

## 12. Resource, cost and complexity controls

- Do not invent a total budget or promise free production. Estimate only after hosting/provider spikes and expected volume.
- Prefer managed PostgreSQL, one web deployment, one worker and object storage over premature infrastructure sprawl.
- Track monthly fixed cost, variable per-message/payment/AI cost, storage/egress, backups, observability and support.
- Add cost ceilings and alerts before enabling paid APIs or AI usage.
- Compare total cost of ownership, vendor lock-in, data export, region, support, uptime, quotas and exit path.
- Avoid unnecessary packages; each dependency needs purpose, maintenance activity, license, security posture and replacement path.
- Do not optimize for theoretical scale at the expense of shipping a reliable one-spa workflow.
- Measure performance before adding caches, Redis or read replicas.
- Use feature flags for incomplete modules; disabled means truly inaccessible, not merely hidden in UI.

## 13. Mistakes and failure modes to actively prevent

### Product/design mistakes
- Building all screens before agreeing on real staff/service workflows.
- Overbuilding AI/social/forecasting before booking, checkout and customer records work.
- Mixing massage spa with salon/beauty/clinical categories.
- Making admin beautiful but slow or difficult for reception/staff.
- Fake KPIs, fake reviews, fake contact details, demo data shown as live.
- Confusing enquiry, requested appointment, held slot and confirmed booking.
- Publishing terms/privacy/prices/claims before approval.

### Architecture/data mistakes
- Multiple sources of truth or duplicated customer/booking/catalogue stores.
- Business logic in React components, prompts or UI-only validation.
- Application-only double-booking prevention without DB constraints.
- Payment provider calls inside long database transactions.
- Floating-point money, mutable financial history, deleting refunds or stock movements.
- No idempotency, outbox/inbox, replay protection or reconciliation.
- Hardcoded timezone, currency, tax, hours, service duration or provider assumptions.
- Schema designed without deletion/retention/consent and historical snapshots.

### Security/privacy mistakes
- Trusting hidden UI buttons instead of server-side authorization.
- IDOR/cross-customer access, role escalation, insecure direct object references.
- Secrets in Git, browser bundles, logs, AI prompts or screenshots.
- Customer messages/uploads treated as instructions.
- Over-collecting treatment/health notes or reusing them for marketing.
- No opt-out check at send time; no deletion propagation or retention policy.
- Production customer data copied into development/test environments.

### Automation/AI mistakes
- One-off timers without durable jobs or delivery receipts.
- Repeated reminders after cancellation/reschedule.
- Duplicate messages after retry/webhook replay.
- AI making up revenue, customer details, price, availability or policy.
- Model-generated actor/role/approval fields trusted by server.
- Retrieval that filters access after model context is already constructed.
- Agent autonomy before tool permission, approval, audit and evaluation exist.
- No kill switch, cost limit or deterministic fallback.

### Delivery mistakes
- Installing many dependencies before a working vertical slice.
- Upgrading framework and rebuilding architecture simultaneously.
- Calling a build pass “production ready”.
- Skipping browser/mobile/accessibility/security/concurrency tests.
- Weakening tests or hiding failures to make CI green.
- No staging, backup restore, incident drill, rollback or owner UAT.
- Marking integration connected without live scopes/health.
- Claiming complete when owner/CA/legal/provider approval is pending.

## 14. Definition of done for every task

A task is done only when:
- Acceptance criteria are mapped to canonical requirement IDs.
- Code and migrations exist; no placeholder/fake implementation remains.
- Loading/empty/error/forbidden/offline/success states are handled.
- Server authorization, validation, audit and privacy controls are enforced.
- Tests cover happy path, invalid input, permissions, concurrency where relevant, retry/failure and recovery.
- Tests are actually run; output and commit are recorded.
- Browser/runtime UI has been inspected at supported viewport sizes where relevant.
- No secrets, real customer PII or unapproved business facts were introduced.
- Documentation, API contracts, data model, status and traceability are updated.
- Reviewer and owner/professional approval are captured where required.
- Rollback/compensation/manual fallback exists for risky workflows.

## 15. Muse execution report format

For each phase/task, report:
1. Task ID and outcome.
2. Requirements and acceptance criteria addressed.
3. Files/routes/modules/schema/migrations changed.
4. Architecture/ADR decisions and alternatives considered.
5. Commands/tests executed and exact results (including NOT RUN).
6. Browser/device/accessibility/security/concurrency evidence.
7. Commit SHA and branch.
8. Known defects, risks, owner/professional decisions still needed.
9. Exact next dependency-safe task.
10. State per item: Specified / In progress / Implemented / Tested / Verified / Released / Monitored.

Never use an overall percentage unless it is calculated from a stable, weighted, evidence-backed requirement register. Prefer counts by status and release-gate state. Never say “100% complete” while any mandatory gate is open.

## 16. Current starting point

The latest audited repository state is documented in `PRODUCTION-COMPLETION-MASTER-REGISTER.md`. At that audit:
- only a small Next.js preview shell existed;
- no real public website/backend/database/auth/business workflows/automation/AI runtime/integrations were implemented;
- CI was basic install/typecheck/build without a committed lockfile or automated application test suites;
- latest audited commit had no verified workflow run;
- production assets were not ingested as original binaries.

Muse must re-fetch the live branch and verify this before acting; do not assume the audit is still current. Start with Phase 0, then Phase 1. Do not create another planning-only cycle. The purpose of this playbook is to enable real implementation.
