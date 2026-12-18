# Production Completion Master Register

**Product:** Black Scissor Spa OS  
**Scope:** Phase 1 massage spa only; single business; Jaipur, India  
**Repository:** somilsharma2000/Spacentre-os  
**Audited branch:** `docs/master-os-muse-execution-upgrade`  
**Audit commit before this register:** `b1d101fd8fd07292d5880b1a46331c09b4a798ae`  
**Audit date:** 2026-12-18  
**Verdict:** NOT IMPLEMENTED / NOT PRODUCTION READY

This is the authoritative implementation-gap and release-evidence register. It supplements (does not replace) the product, domain, architecture, security and QA specifications. It must be updated from code and test evidence, not from estimates or agent assertions.

## 1. What the repository actually contains

A fresh recursive tree inspection of the audited branch returned 111 entries (directories included). The repository contains extensive Markdown specifications, one small Next.js frontend shell, a package manifest, TypeScript configuration, global CSS, one GitHub Actions workflow and two explicitly labelled draft SVG files.

Actual code currently present:
- `app/page.tsx`: client-side navigation/demo shell with placeholder modules and static descriptions.
- `app/layout.tsx`, `app/globals.css`: app layout and visual shell.
- `package.json`: Next.js/React/TypeScript only.
- `tsconfig.json`, `next-env.d.ts`.
- `.github/workflows/ci.yml`: install, typecheck and build only.
- `public/brand/drafts/`: two draft SVGs; not approved master logo artwork.

Not found in the audited tree:
- Public website routes and actual customer-facing pages.
- Authentication, session handling, MFA, RBAC or object-level authorization.
- Backend domain services, API route handlers/server actions for business operations.
- Database client, physical schema, migrations, seed strategy or transactional constraints.
- Booking/resource allocation engine.
- Customer/lead records, consent ledger or CRM implementation.
- Service delivery, POS, payment ledger, refund/reconciliation implementation.
- Staff, shifts, skills, rooms, equipment and leave implementation.
- Inventory ledger, purchasing and supplier workflows.
- Durable queue, outbox/inbox, worker, scheduler, DLQ or notification delivery.
- Integration adapters, verified OAuth/webhook lifecycle or provider connections.
- AI gateway, retrieval, tool authorization, approval workflow or evaluation harness.
- Automated unit, integration, E2E, concurrency, accessibility, security or load tests.
- Production deployment configuration, environment schema, secret management, observability, backup/restore automation or incident runbooks wired to a real environment.
- Approved original B3 logo/photography binary assets in the repository.

The CI workflow runs on pull requests and pushes to `main`, not arbitrary feature-branch pushes. The audited branch had no associated push workflow run and no combined status checks at audit time. CI currently performs `npm install`, `npm run typecheck`, and `npm run build`; no lockfile is committed. Do not treat historical CI run references in older documents as evidence for this audited commit.

## 2. Completion vocabulary and evidence rules

Every requirement must use exactly one state:
- **Not specified** — behavior/contract is missing.
- **Specified** — written contract exists and has been reviewed for contradictions.
- **In progress** — implementation is underway.
- **Implemented** — code exists, but has not passed required tests.
- **Tested** — automated/manual tests passed in a named environment.
- **Verified** — independent evidence, realistic data and acceptance checks prove behavior.
- **Released** — approved deployment is serving the feature.
- **Monitored** — telemetry, alerts, runbook and operational owner are active.

A document, UI mock, screenshot, generated design, placeholder, seeded demo record or successful TypeScript build is not a working feature. A feature cannot advance based on an agent's self-report alone.

Every Verified/Released item must link to: requirement ID; commit; code paths; migration/version; test run and results; environment; reviewer; known limitations; rollback/recovery; owner acceptance where required.

## 3. Product boundary — non-negotiable

Phase 1 serves a massage spa only. Exclude salon, haircut, hair care, nails, makeup, general beauty retail and medspa/clinical workflows unless the owner changes scope.

The OS is a dedicated single-business system, not a multi-tenant SaaS product. Build a clean business boundary without introducing tenant provisioning or billing complexity.

The business journey must work end-to-end:
**discover → enquire → qualify → availability → book → confirm → prepare → arrive/check-in → assign room/staff → deliver massage → complete → checkout → collect/reconcile → follow up → retain → report.**

The public website and admin must use one backend, one service catalogue, one availability engine and one source of truth. An enquiry is not a booking. A booking is not confirmed until the booking transaction and configured policy/payment requirements succeed.

## 4. P0 platform foundation — all required before real customer data

| ID | Capability | Required implementation and proof | Current state |
|---|---|---|---|
| P0-01 | Repository/build foundation | Lockfile; deterministic install; supported Node version; lint/format/typecheck/build; dependency/license/secret scanning; CI on PR and active development branch; protected main; reproducible build | Partial CI only; no lockfile/lint/tests |
| P0-02 | Environment/config | Validated env schema; dev/staging/prod separation; startup fail-fast; no secrets in Git/client bundle; rotation/revocation procedure | Not implemented |
| P0-03 | Identity | Secure sign-in, session rotation/revocation, MFA for owner/admin, password reset, invite, offboarding, brute-force protection | Not implemented |
| P0-04 | Authorization | Server-side role + action + object/resource-level authorization on every read/write; deny-by-default; permission tests | Not implemented |
| P0-05 | Audit | Append-only/tamper-resistant records for sign-in, customer access, booking changes, discounts, refunds, finance, exports, AI tools, settings and integrations | Not implemented |
| P0-06 | Database | PostgreSQL physical ERD/data dictionary; migrations; constraints; indexes; unique/idempotency keys; transaction boundaries; backup and migration rollback/forward strategy | Logical concepts only |
| P0-07 | API contracts | Versioned OpenAPI; schemas; auth scopes; errors; pagination; rate limits; idempotency; concurrency/version handling; webhook contracts | Not implemented |
| P0-08 | Reliability | Structured redacted logs, metrics, traces, health/readiness, error reporting, alert ownership, incident/runbook links | Not implemented |
| P0-09 | Data protection | Data inventory, purpose, consent/notice versions, channel suppression, retention, export/correction/erasure, vendor register, breach workflow | Policy outline only |
| P0-10 | Delivery pipeline | Staging deploy, migration validation, smoke tests, immutable artifact promotion, release approval, rollback/forward-fix evidence | Not implemented |

## 5. P0 operational vertical slice

The following must work as one integrated real workflow before accepting public bookings:

| ID | Capability | Required behavior / critical invariants | Current state |
|---|---|---|---|
| OPS-01 | Service catalogue | Owner-approved massage-only services; duration, buffer, price/tax configuration, active dates, eligibility and staff/resource requirements | No real catalogue |
| OPS-02 | Staff & skills | Staff profiles, skills/certifications as applicable, shifts, leave, breaks, working hours, access restrictions | Not implemented |
| OPS-03 | Rooms/resources | Room availability, compatible equipment, cleaning/turnover buffer, maintenance blocks and room capacity | Not implemented |
| OPS-04 | Availability engine | Calculate valid slots from service duration + buffers + staff skill + shift + room + equipment + business hours + existing holds/bookings | Not implemented |
| OPS-05 | Booking transaction | Atomic allocation of all required resources; prevent concurrent double booking; idempotent create/update/cancel; hold expiry; time-zone correctness | Not implemented |
| OPS-06 | Booking lifecycle | Requested, pending, confirmed, rescheduled, checked-in, in-service, completed, cancelled, no-show, expired and refund-related states with allowed transitions | Specified conceptually; no runtime |
| OPS-07 | Front desk | Search customer, walk-in, waitlist, check-in, assign eligible staff/room, reschedule/cancel with reason and policy | Not implemented |
| OPS-08 | Customer/CRM | Canonical profile, contact verification, dedupe/merge, visit history, consent and preferences, communication suppression | Not implemented |
| OPS-09 | Service delivery | Start/pause/complete, actual timestamps, assigned staff/resources, service notes minimization, exception and incident workflow | Not implemented |
| OPS-10 | Checkout/POS | Line items, discounts with limits/approval, tax configuration, invoice numbering, payment methods, partial payment and receipt | Not implemented |
| OPS-11 | Payment integrity | Provider reference, pending/succeeded/failed/unknown/refunded/partially-refunded states; signed webhook; idempotent capture/refund; settlement reconciliation | Not implemented |
| OPS-12 | Finance | Cash drawer/open-close, expenses, ledger/reconciliation, daily close, adjustments with reason/approval; no silent edits | Not implemented |
| OPS-13 | Notifications | Booking confirmation/change/cancellation/reminder/receipt/follow-up; consent/quiet-hours/templates/provider status and human fallback | Not implemented |
| OPS-14 | Owner command view | Real-time/period-bound KPIs from governed definitions; freshness/source; no demo values or fabricated metrics | Placeholder only |

## 6. P1 business operations and growth

| ID | Capability | Required implementation and proof | Current state |
|---|---|---|---|
| GROW-01 | Public website | Responsive, accessible pages; real approved B3 assets; service pages from canonical catalogue; contact/enquiry; SEO metadata; sitemap/robots/canonical; no invented claims | Not implemented |
| GROW-02 | Request appointment | Public enquiry/request flow with durable storage, validation, spam/rate limiting, dedupe, status tracking and human follow-up; do not imply confirmed booking | Not implemented |
| GROW-03 | Website booking | Only enabled after real availability/booking/policy/payment flow is proven end-to-end | Not implemented |
| GROW-04 | Local SEO | Verified NAP/map pin/profile ownership; local keyword and content plan; Search Console/analytics consent; structured data validated against real facts | Research/outline only |
| GROW-05 | Content studio | Approved brand templates, content calendar, asset rights/provenance, human approval, platform-specific preview and publishing audit | Not implemented |
| GROW-06 | Campaign/lead attribution | UTM/source capture, consent, dedupe, funnel events, campaign cost/revenue definitions and attribution caveats | Not implemented |
| GROW-07 | Customer retention | Opt-in segmentation, visit-based follow-up, rebooking prompts, win-back and frequency caps; no sensitive treatment inference | Not implemented |
| GROW-08 | Feedback/reviews | Genuine post-visit feedback, compliant review request, negative-feedback service recovery; no review gating or fabricated reviews | Not implemented |
| OPS-15 | Inventory | Item/variant/unit, supplier, purchase order, receiving, stock movement ledger, consumption recipes, count/adjustment approval, low-stock thresholds | Not implemented |
| OPS-16 | Purchasing | Requisition, budget/approval, supplier comparison, order, receive, invoice match and discrepancy resolution | Not implemented |
| OPS-17 | Workforce | Attendance/leave/shift changes, skills, commission/payroll export only after policy and CA review; sensitive staff data restrictions | Not implemented |
| OPS-18 | Tasks/checklists | Opening/closing, cleaning/room turnover, maintenance, recurring tasks, assignment, evidence and escalation | Not implemented |
| OPS-19 | Packages/memberships | Only if owner approves: entitlement ledger, expiry, redemption, pause/refund rules, liability and reconciliation | Not specified/owner decision |
| OPS-20 | Reporting | Daily close, sales, utilization, rebooking, customer cohort, staff performance and inventory reports with canonical formulas and access controls | Not implemented |

## 7. Automation system — required shared runtime, not a collection of timers

The automation platform must include:
1. Trigger registry with typed domain events and versioned schemas.
2. Deterministic rule evaluator with eligibility, exclusion, consent, quiet-hours and frequency-cap checks.
3. Approval policy: assist-only, pre-authorized bounded action, or owner approval.
4. Transactional outbox/inbox; durable job queue; worker; scheduler; retries with jitter; timeouts; dedupe/idempotency.
5. Dead-letter queue with reason, replay limits, operator resolution and audit.
6. Provider adapters with delivery receipts, rate limits, cost limits, circuit breakers and fallback.
7. Suppression/opt-out check immediately before dispatch, not only when scheduling.
8. Cancellation/reschedule invalidation so stale reminders are never sent.
9. Per-automation enable/disable, pause-all kill switch, dry-run, preview and test-send.
10. Run history, actor, rule version, inputs, outcome, provider ID, costs, errors and recovery.
11. Monitoring for queue age/depth, failed jobs, DLQ, provider lag, spend and delivery rate.
12. Tests for duplicates, retries, out-of-order events, daylight/time-zone boundaries, opt-out race, provider outage, stale booking and replay.

First release automation candidates: booking confirmation, reminder, cancellation/reschedule notice, post-visit feedback request, approved rebooking reminder, low-stock alert and daily owner briefing. Each channel and timing remains subject to owner policy and provider approval.

**Current state:** design documentation only; no scheduler, worker, queue, outbox, adapter, consent gate or delivery telemetry in code.

## 8. AI intelligence system — add only after deterministic core is trusted

Required components:
- AI gateway/model abstraction, provider allowlist and data-processing review.
- Curated, versioned knowledge registry with provenance, expiry, owner and revocation.
- Retrieval authorization before context reaches the model; tenant/business and role scoping.
- Tool registry with JSON schemas, server-side permission checks and explicit risk tiers.
- Deterministic rules for availability, price, tax, payment, refunds, stock and finance; never delegate these calculations to an LLM.
- Human approval inbox for public content, discounts, refunds, finance changes, purchasing, policy changes and other high-impact actions.
- Prompt-injection defenses for customer messages, uploads, web content and retrieved documents.
- PII minimization/redaction; no secrets, payment credentials or unnecessary sensitive treatment notes in prompts/logs.
- Evidence-backed answers: source, period, freshness, record IDs and missing data; separate verified fact, inference and recommendation.
- Evaluation datasets for correctness, refusal, privacy, role leakage, prompt injection, tool misuse, approval bypass, hallucinations, duplicate actions and multilingual behavior.
- Spend/token/latency limits, caching policy, model fallback, circuit breaker, owner kill switch and AI-disabled operating mode.
- Full tool-call audit: actor, approver, tool, policy, inputs, evidence, outcome and reversal reference.

AI must never autonomously move money, issue refunds, alter financial records, change prices/policies, make clinical/treatment suitability decisions, publish externally, spend on ads, disclose/delete customer data or make staff disciplinary decisions. All core workflows must continue when AI is disabled.

**Current state:** AI governance/specification only; no runtime, retrieval, tools, approval workflow or evaluation tests in code.

## 9. Integration system — provider by provider

For each provider, implement a separate adapter and evidence pack:
- Owner/account identity and eligibility verified.
- Requested scopes and data direction documented.
- Credential stored in secret manager; no frontend exposure.
- OAuth state/PKCE and callback validation where applicable.
- Webhook signature, timestamp/replay validation and dedupe.
- Provider rate limits, retries, timeouts and unknown-outcome reconciliation.
- Field ownership, conflict resolution and deletion/opt-out propagation.
- Health, last success, sync lag, errors, cost/quota and disconnect/revoke.
- Sandbox tests and owner-authorized production smoke test.

Candidate providers remain unselected/unconnected: payment, WhatsApp, SMS, email, Meta, Google Business Profile, Search Console, Analytics, telephony/voice, calendar and accounting export. Do not display Connected until live health checks pass.

## 10. Security, legal, privacy and operational assurance

Before launch, prove:
- Threat model and data-flow inventory, attack-surface review and abuse cases.
- MFA, secure sessions, server-side authorization, object-level access tests and privileged-action audit.
- Encryption, key management, secret rotation, secure upload and malware controls where applicable.
- Dependency/SBOM/license review, secret scan, SAST, DAST and independent penetration test.
- DPDP readiness and applicable commencement review with qualified Indian counsel; privacy notice, purpose limitation, consent/withdrawal, data principal requests, retention and processor contracts.
- CA approval of GST classification/rates, invoice rules, accounting and refund treatment.
- Consumer, employment, messaging, payment and recording requirements reviewed where applicable.
- Encrypted backups, point-in-time recovery where supported, owner-approved RPO/RTO, successful restore drill and evidence.
- Incident response, breach escalation, access revocation, continuity/manual fallback and postmortem.
- WCAG 2.2 AA automated + manual accessibility checks; responsive/mobile testing.
- Performance budgets and realistic load tests; Core Web Vitals field data only after real traffic exists.
- Staff training, owner UAT, support/incident owner, go-live checklist and rollback plan.

## 11. Critical business discovery blockers — do not fabricate defaults

The following owner inputs remain necessary for real configuration:
- Approved massage service menu, descriptions, duration, buffer, price and staff/room/equipment compatibility.
- Operating days/hours, booking horizon, slot granularity, lead time, walk-in and waitlist rules.
- Staff roster, roles, skills, shifts, leave, breaks and permissions.
- Actual room/equipment inventory and cleaning/turnover rules.
- Deposit/prepayment, cancellation, reschedule, no-show, late arrival, refund and package policies.
- Tax/invoice decisions signed off by CA.
- Payment, messaging, email and telephony providers/accounts/budget.
- Verified official business identity, domain, contact channels, location/map pin and listing ownership.
- Privacy/marketing consent wording and retention policy.
- Owner-approved launch scope, budget and operational support model.

The planning baseline of 3 rooms and 5 staff is owner-reported and must be reconfirmed before production configuration. Never publish unverified contact details, address, map pin, hours, reviews, prices, offers or claims.

## 12. Release gates — no skipping

### Gate A: Build-ready
- Owner discovery complete for MVP.
- Requirements, role matrix, physical ERD, API/event contracts and threat model reviewed.
- Architecture decisions recorded with alternatives and rationale.
- No unresolved P0 ambiguity in booking, payments, privacy or permissions.

### Gate B: Foundation verified
- Reproducible build/lockfile/CI.
- Auth, MFA, RBAC, audit, migrations, secrets, staging and observability implemented.
- Security and authorization tests pass.

### Gate C: Core operations verified
- Service → availability → booking → check-in → service → checkout → payment → reconciliation works end-to-end.
- Concurrency tests prove no double-booking or duplicate financial capture.
- Manual fallback and recovery tested.

### Gate D: Customer and growth verified
- Public website uses approved assets and real facts.
- Enquiry is durably stored and staff can action it.
- Booking is enabled only after atomic allocation and policy/payment checks pass.
- SEO, analytics, consent and accessibility validated.

### Gate E: Automation/AI/integrations verified
- Durable delivery, opt-out, retries, DLQ, replay and provider outage tested.
- AI role/privacy/prompt-injection/approval evaluations pass.
- Every provider connection is owner-authorized and live-health verified.

### Gate F: Production readiness
- Security review/penetration test and high-risk remediation.
- Backup restore, incident drill, monitoring and rollback evidence.
- CA/legal sign-off where required.
- Staff training, owner UAT and explicit go-live approval.
- Staged release, post-deploy smoke tests and monitored pilot.

## 13. Immediate repository engineering corrections

1. Add a committed package lockfile and use `npm ci` (or choose one package manager and commit its lockfile).
2. Add lint/format, unit, integration, E2E, migration, secret/dependency/license and security checks to CI.
3. Run CI on the active implementation branch as well as pull requests; protect `main` with required checks and review.
4. Add a minimal test harness and prove the pipeline with a deliberately failing test before relying on it.
5. Remove draft logo SVGs from any production asset path; preserve them only as clearly marked non-approved drafts or remove after provenance review.
6. Ingest exact approved B3 and accepted photography originals from the authorized asset library; record hashes, dimensions, license/approval and derivative provenance. Never redraw or regenerate B3.
7. Replace the single preview route with a real public website at `/` and authenticated admin under `/admin`; no preview workspace selector in production.
8. Reconcile stale audit documents so historical findings are clearly dated and superseded where later tree/code evidence differs.
9. Keep this register and `IMPLEMENTATION-STATUS.md` synchronized after every verified change.

## 14. Current audited status

| Layer | Status |
|---|---|
| Product vision and domain planning | Substantial documentation present; owner discovery incomplete |
| Detailed build-ready specification | Partial; physical contracts and business decisions remain open |
| Frontend | Initial admin preview shell only |
| Public website | Not implemented |
| Backend/API | Not implemented |
| Database/migrations | Not implemented |
| Authentication/authorization | Not implemented |
| Booking/resource engine | Not implemented |
| CRM/customer data | Not implemented |
| POS/payments/finance | Not implemented |
| Inventory/workforce/tasks | Not implemented |
| Automation runtime | Not implemented |
| AI runtime/evaluations | Not implemented |
| Integrations | Not connected or runtime-verified |
| CI | Basic install/typecheck/build only; no lockfile; no tests |
| Security/privacy implementation | Not implemented; policy baseline only |
| Production infrastructure/operations | Not implemented |
| Approved binary brand assets | Not present in repository |
| UAT/owner sign-off | Not evidenced |
| Production deployment | Not evidenced |

**Final verdict: NOT BUILD-COMPLETE. NOT PRODUCTION-READY.**

This register defines what complete means. It does not claim the work has been done. Update each row only when code and evidence exist. Do not mark the whole product complete while any required release gate remains open.
