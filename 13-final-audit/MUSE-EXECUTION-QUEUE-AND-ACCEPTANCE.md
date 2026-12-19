# Muse Execution Queue & Acceptance Gates — Black Scissor Spa OS

**Purpose:** Convert the remaining audit gaps into bounded, verifiable tasks. This is the current execution queue for the single-business Spa OS.
**Rule:** Muse must inspect the live branch/tree/CI before each task. Work from `docs/master-os-muse-execution-upgrade` until a reviewed implementation branch is created. Do not merge/deploy or connect providers without owner approval.

## Operating sequence
Parallelize independent document reconciliation, UX design and research. Serialize schema, auth, booking, payment and release dependencies. Each task must update source-of-truth docs, decision/risk/status registers and evidence.

| Task | Workstream | Priority | Depends on | Required skills | Deliverables | Acceptance gate |
|---|---|---|---|---|---|---|
| MQ-01 Canonical reconciliation | Product/Architecture/QA | P0 | Current branch inspection | BA, architect, QA, Devil's Advocate | Requirement ID crosswalk; workflow/screen/API/entity mapping; conflict/supersession register | No duplicate IDs or unresolved critical conflicts; every existing canonical source linked |
| MQ-02 Owner discovery pack | Product/Spa Ops/Finance | P0 | MQ-01 | Spa SME, BA, owner, CA/legal as needed | Evidence-backed OD-001…OD-024 decision log; draft config schema | Unknowns remain draft; owner/professional approvals recorded; no fabricated production config |
| MQ-03 Asset ingestion | Brand/Frontend | P0 for public brand release; parallel otherwise | Authorized asset access | Asset manager, designer, frontend | B3/photo binaries, SHA-256 manifest, responsive derivatives, approval records | Exact approved B3 preserved; originals immutable; binaries verified in Git tree; no placeholder |
| MQ-04 High-fidelity experience | UX/Brand/QA | P1 | MQ-01; owner discovery where factual | UX researcher, product designer, accessibility | Owner/Manager/Reception/Staff/Customer journeys, responsive screens, prototype, usability script | Existing screen IDs mapped; task flows validated; no invented data; accessibility review |
| MQ-05 Technical spike & stack lock | Architecture/Platform | P0 | MQ-01 | Senior TS engineer, DBA, AppSec, DevOps | ADR with versions, Node compatibility, PostgreSQL booking constraint spike, ORM/migration spike, auth/DAL spike, pg-boss spike | Reproducible CI spike; measured alternatives; no RC packages in production; owner approves provider/budget decisions |
| MQ-06 Requirements/test expansion | QA/Engineering | P0 | MQ-01 | QA automation, BA, domain engineers | Atomic requirement rows, executable test IDs, screen/API/entity/permission/event/failure/evidence mapping | All critical paths mapped; no “pass” without run artifact |
| MQ-07 First real vertical slice | Operations Core | P0 after MQ-02/MQ-05/MQ-06 | Schema/API/auth decision | Backend, frontend, DBA, QA, spa SME | Authenticated service/customer/availability/booking/front desk/session/checkout flow | Real PostgreSQL; no double-booking; audit/RBAC; E2E; concurrency; recovery; owner acceptance |
| MQ-08 Quality/release evidence | QA/AppSec/SRE | P0 before pilot | MQ-07 | QA, AppSec, SRE, accessibility, CA as applicable | Security/accessibility/performance/restore reports, runbooks, UAT | All hard blockers closed; rollback/backup verified; no critical unresolved defect |

## MQ-01 — Reconciliation method
1. Enumerate every current source spec and its authority/version.
2. Import existing requirement IDs verbatim; do not replace them with the reserved BS-Dxx ranges.
3. Map each original requirement to a canonical ID or record why it is duplicate/superseded/contradictory.
4. Reconcile workflow IDs to existing core workflow/lead lifecycle/booking/automation docs.
5. Reconcile screen IDs from Admin Panel Screen Specification; do not assign new SCR IDs until full inventory checked.
6. Reconcile API/data entities from DATA-MODEL-AND-API-CONTRACTS; if missing, create versioned contract drafts.
7. Produce machine-readable CSV/JSON crosswalk only if it adds a maintainable source of truth; Markdown remains the human-readable index.
8. Independent Devil's Advocate review of booking, payments, privacy, inventory and AI action boundaries.

## MQ-02 — Owner discovery
Owner inputs must be requested in short, grouped batches by decision dependency. Muse may research official requirements and prepare options, but owner selects business policy. CA/legal review where needed. No live data seed until activation gate is signed.

## MQ-03 — Asset ingestion
Search authorized Muse workspace/project attachments and local assets first. Do not regenerate. If inaccessible, report exact missing filenames and continue other tasks. Do not ask for a general ZIP.

## MQ-04 — Experience validation
Create annotated desktop/mobile designs for:
- Customer discovery/enquiry/booking.
- Reception Today Desk, quick booking, check-in, checkout.
- Therapist My Day, room readiness, session and turnover.
- Manager staffing/resource/exception management.
- Owner Command Center, daily close, approvals and reports.
- Customer self-service only after secure identity/ownership design.
Run task-based testing with representative real users; personas remain hypotheses until tested.

## MQ-05 — Technical spike
Test:
- PostgreSQL exclusion/range constraints and concurrency for resource overlaps.
- ORM migration/review and exact-money representation.
- Auth library compatibility, MFA, session revocation and server-side DAL.
- pg-boss transaction integration, retries, dedupe, DLQ and worker lifecycle.
- Hosting runtime compatibility, connection pooling, backup/restore and deployment.
Choose no additional service unless a measured need and monthly cost are documented.

## MQ-06 — Traceability and tests
Prioritize test IDs for:
- BOOK-RACE: overlapping booking/resource race.
- BOOK-RESCHED: reschedule/cancel concurrency.
- PAY-UNKNOWN: timeout after provider capture.
- PAY-REPLAY: duplicate webhook/capture/refund idempotency.
- CONSENT-RACE: opt-out while message queued.
- STOCK-RACE: concurrent consumption/count adjustment.
- RBAC-IDOR: direct unauthorized record access.
- AI-TOOL-DENY: prompt injection / unauthorized tool attempt.
- RESTORE-DRILL: restore and reconciliation.
- UX-CRITICAL: task completion/time/error by role.
These are planning test IDs; reconcile existing test naming before adopting.

## Parallel-safe tasks
- Owner discovery register preparation and source research.
- Asset search/manifest creation (without altering assets).
- Screen inventory reconciliation and high-fidelity design.
- Technology spike and test harness planning.
- Benchmark source verification and QA traceability.

## Serialized tasks
- Canonical schema and migration ownership.
- Authentication and permission foundation before real records.
- Booking/resource allocation before customer self-booking.
- Payment intent/reconciliation before live payment.
- Queue/outbox before automated customer messages.
- Data lineage before analytics/AI.
- AI read-only evaluation before approved actions.
- Security/recovery/UAT before pilot.

## Stop and escalate
Stop affected task for missing owner policy, ambiguous business identity, unknown legal/tax treatment, inaccessible approved binary, provider terms/account approval, destructive migration, secret exposure, unsafe treatment/health claim, unbounded spend or irreversible external action. Continue independent safe tasks and report exact blocker.

## Muse completion report
For each MQ task report: branch/base SHA; task IDs; files changed; requirement/workflow/screen/benchmark IDs; decisions made vs pending; exact commands; CI/test links; artifacts/screenshots; security/accessibility findings; known limitations; rollback; owner sign-off; status. Never summarize planned work as implemented.


## Canonical ID source
Use `09-quality-assurance/CANONICAL-ID-CROSSWALK.md` before creating IDs. Existing S01–S22 are canonical; the reserved SCR namespace in earlier planning text is superseded. Existing D01–D22 and Core Workflow A–F remain authoritative source identifiers.


## Atomic requirements and UX research update
- First atomic catalogue now exists: `09-quality-assurance/ATOMIC-BUSINESS-REQUIREMENTS-REGISTER.md` (4 per D01–D22 + 6 cross-domain). MQ-01 must import remaining source clauses and add only reviewed IDs.
- Usability protocol now exists: `04-experience-design/UX-RESEARCH-AND-USABILITY-TEST-PLAN.md`. MQ-04 must conduct actual sessions and retests; a written protocol is not validation evidence.


## Missing-information acquisition is mandatory — 2026-12-19

Before executing MQ-01…MQ-08, Muse must read:
- `13-final-audit/MUSE-MISSING-INFORMATION-ACQUISITION-AND-AUTONOMOUS-EXECUTION-PROTOCOL.md`

The protocol's GAP-001…GAP-025 ledger is the initial acquisition baseline. Reconcile it against the live tree, current docs, code, Git history, assets and CI; expand it with newly discovered gaps using the next unused ID. Do not create a parallel gap spreadsheet.

**Ownership rule:** Muse independently obtains repository evidence, official public research, technical investigation and approved asset evidence. The owner supplies only real business decisions/authorizations; CA/legal/qualified specialists provide professional approvals; authorized humans/providers supply witnessed operational evidence. Muse prepares all decision packs and review protocols.

**Execution rule:** For every gap, classify A–I, record evidence and confidence, define safe interim state, link it to a task and release gate, and close it only with acceptance evidence. Technical choices are resolved by ADR/spike, not owner preference surveys. Owner questions are grouped, decision-ready and limited to facts/policies only the owner can know.

**No idle blocking:** If a service price, schedule, policy, account or professional sign-off is pending, continue independent schema/design/validation/test work. Block only the affected activation or release gate. Do not fabricate real values or activate draft configuration.

**First sequence after protocol adoption:**
1. Live branch/tree/HEAD/CI audit and reconcile GAP-001…GAP-025.
2. Complete MQ-01 crosswalk and MQ-06 atomic requirements expansion.
3. Run independent MQ-03 asset discovery and MQ-04 screen/UX inventory.
4. Execute MQ-05 technical spikes and create evidence-backed ADRs.
5. Prepare a concise owner decision batch for only unresolved OD items.
6. Convert each P0 contract into task cards and proceed in dependency order; no plan-only completion.
