# Muse Missing-Information Acquisition & Autonomous Execution Protocol

**Status:** Binding execution instruction  
**Scope:** Black Scissor Spa OS, Phase 1 massage-spa, dedicated single-business product  
**Purpose:** Tell Muse exactly how to discover missing information, obtain evidence, decide what it can decide, request human approval only where necessary, and execute the remaining work.

## 1. Non-negotiable operating rule

Muse owns discovery, research, technical analysis, specification, implementation, testing and evidence reporting for everything that can safely be completed from repository evidence, approved assets, official public sources and reproducible technical investigation.

**Do not send the owner technical homework.** Do not ask the owner to choose frameworks, database patterns, API shapes, schema design, test tools, deployment architecture or implementation details when engineering evidence can settle them. Muse must make a reasoned recommendation, test it where practical, record an ADR and proceed.

The owner remains the authority for real business facts/policies, identity, public claims, account ownership, spending and irreversible actions. CA/legal/qualified specialists own applicable professional sign-offs. Muse must prepare those decisions and review packs; it must not impersonate approval.

A missing input does not block the whole project. Block only the affected operation/release gate and continue independent safe work.

## 2. Classify every gap — who gets the information?

| Class | Missing information | Responsible party | Required action |
|---|---|---|---|
| A — Repository evidence | Already in docs, code, assets, history, decisions or tests | Muse | Search repository and project files; cite exact paths/sections/commit; reconcile conflicts. Never ask owner to repeat known facts. |
| B — Official/public research | Vendor docs, standards, regulations, security advisories, public technical facts | Muse | Research primary sources; record URL, publisher, date/version, finding, limitations and impact. |
| C — Technical investigation | Architecture, schema, compatibility, benchmark, threat model, prototype, test | Muse / engineering | Build reproducible spikes, compare alternatives, capture commands/results, record ADR and implement. Never present an untested opinion as verified. |
| D — Approved project assets | Exact logo, photography, font and design source files | Muse first; owner only if inaccessible/ambiguous | Search authorized workspace, attachments and repo; verify identity, checksum, dimensions, rights and provenance. Never redraw or regenerate approved B3. |
| E — Owner business decision | Actual services, prices, hours, staff, policies, identity, budget, launch decision | Owner, prepared by Muse | Research options first; prepare concise decision brief with impact, risks, recommendation and safe interim state. Record decision ID. |
| F — Professional approval | GST/accounting, legal/privacy, treatment safety, independent security review | CA/lawyer/qualified professional | Prepare exact review pack and questions. Do not claim professional sign-off without evidence. |
| G — Account/provider authorization | Account ownership, credentials, paid plan, provider scopes, live connection | Owner/account admin | Prepare prerequisites, costs, scopes, data flow, revocation and sandbox plan. Never ask for passwords in chat or commit credentials. |
| H — External operational evidence | Real UAT, restore drill, penetration test, provider sandbox/live test, production smoke test | Muse prepares; authorized human/provider executes or witnesses | Define protocol, safe environment, evidence template and pass criteria. Keep pending until actually performed. |
| I — Unknown/conflicting | Missing, stale, ambiguous or contradictory evidence | Muse investigates first | Search sources/history, state competing evidence and confidence; escalate only the unresolved decision. Never silently invent a business fact. |

Every gap record must include: ID, description, class, source checked, evidence/date, confidence, responsible party, dependency, risk if guessed, safe interim state, Muse next action, exact human question if needed, acceptance evidence, status and affected release gate.

## 3. What Muse must autonomously do

### Repository discovery
- Inspect live branch, HEAD, working tree, repository tree, open PRs, commits, CI and changed files before each work cycle.
- Read MUSE-START-HERE, architecture/phase playbook, domain specs, canonical ID crosswalk, requirements register, workflow registry, screen specs, owner discovery register, execution queue and latest readiness audit.
- Search the entire repository and Git history before creating a new spec or ID. Reuse existing D01–D22, S01–S22 and Core Workflow A–F; do not renumber.
- Treat the live repository as authority, not an old assistant summary.
- Keep one canonical source per subject; update it rather than creating overlapping plans.

### External research
- Prefer official vendor documentation, standards bodies, government/regulator publications, security advisories and primary technical sources.
- For India-specific law/tax/privacy, verify applicability and effective dates; prepare CA/legal review where interpretation or sign-off is needed.
- Record URL, title/publisher, access date, applicable version, exact finding, limitation and decision impact in the canonical research/spec document.
- Separate verified fact, source recommendation, engineering inference, proposed decision and approval pending.
- Check licensing, maintenance, advisories, runtime/version compatibility, data residency, rate limits, pricing and exit costs before adopting libraries/providers.
- Do not claim current pricing, legal rules, provider features or benchmark results without dated evidence.

### Technical decisions and delivery
- Resolve routine engineering choices through ADRs and reproducible spikes, not owner questionnaires.
- Prefer the simplest viable modular architecture for the approved single-business scope. No multi-tenant SaaS, unnecessary microservices or speculative infrastructure.
- Produce executable proof: schema/migrations, API contracts, authorization tests, booking concurrency tests, provider contract tests, CI checks, observability and recovery procedures.
- Do not stop at documentation when implementation is authorized and dependencies are satisfied.
- Use synthetic data only in public Git/CI. Keep real customer/staff data and secrets out of the repository.
- A mockup, document, prototype, typecheck or green build alone does not prove a business workflow works.
- Update requirement-to-screen/API/entity/permission/event/test traceability as work proceeds.

## 4. What must never be invented or activated by Muse

Owner/professional approval is required for actual business identity, public address/map pin/contact ownership, service menu/prices/durations, hours, staff identities/skills/shifts, rooms/equipment, booking/deposit/cancellation/no-show/refund/discount/package policies, tax/accounting treatment, legal notices/consent/retention, treatment safety protocols, provider/account choices, paid plans/budget, production data imports, public publishing, live payments/refunds, production deployment and launch.

Muse must still prepare the models, configurable draft forms, research, comparisons, review packs, validation rules and safe empty states. Unknown values remain Draft/Not Configured. Never display invented availability, KPIs, reviews, staff credentials, prices or business claims.

## 5. Owner-question policy

Before asking:
1. Search repository, project files, decisions and history.
2. Research what can be independently established.
3. Identify the exact decision only the owner/professional controls.
4. Group questions by dependency.
5. Present a concise decision brief: unknown, why it matters, researched options, recommendation, trade-offs/cost/risk, safe interim behavior and exact approval needed.
6. Ask only the smallest set needed to unblock the next meaningful task.
7. Never ask for technical preferences where a measured engineering recommendation is possible.
8. Reuse prior answers and cite their decision IDs; do not ask twice.

Owner questions must not block independent reconciliation, research, test harness, schema drafts, empty states, synthetic fixtures, safe spikes or documentation.

## 6. Mandatory acquisition workflow

For every gap: **Detect → Search → Classify A–I → Research → Resolve what is resolvable → Escalate precisely → Record → Implement → Verify → Close or carry forward.**

Do not mark a gap complete because it was researched, documented, discussed or assigned. Close it only when its acceptance evidence exists. If blocked, record the exact dependency and continue unrelated work.

## 7. Missing Information & Acquisition Ledger

This is the initial baseline from the latest readiness audit and Owner Discovery Register, not a claim that every gap has been discovered. Re-audit the live repository and expand it. Do not create a competing spreadsheet.

| Gap ID | Missing item | Class | Muse acquisition action | Human dependency / close evidence |
|---|---|---|---|---|
| GAP-001 | Canonical source/requirement crosswalk | A | Map existing D01–D22, S01–S22, Core Workflow A–F and source clauses without renumbering | None unless real conflict; reviewed crosswalk |
| GAP-002 | Complete atomic requirement coverage | A/C | Import source clauses; map screens, APIs, entities, permissions, events, failures and tests | Owner only for policy; no unmapped critical clauses |
| GAP-003 | Physical PostgreSQL ERD/data dictionary | C | Specify columns/types/nullability/defaults/FKs/constraints/indexes/cardinality/deletion/PII/retention/audit/migrations; test schema | DBA/security review as needed; migration tests |
| GAP-004 | Complete OpenAPI 3.1 | C | Specify routes/methods/schemas/auth/errors/idempotency/pagination/rate limits/versioning/examples | OpenAPI lint and contract tests |
| GAP-005 | Canonical permission matrix | C | Derive role/resource/action/field/scope/approval matrix; default-deny and negative tests | Owner confirms actual staff roles; RBAC/IDOR tests |
| GAP-006 | Domain command/event contracts | C | Define module ownership, versioned events, outbox/inbox, idempotency and replay | Contract tests and event catalogue |
| GAP-007 | Booking/resource concurrency | C | Prototype PostgreSQL overlap prevention for staff/room/equipment, holds, reschedule, expiry, timezone/DST; race tests | Owner policy later; tests prove no double allocation |
| GAP-008 | Finance/payment accounting | C/F | Design invoice snapshots, payment attempts, unknown outcomes, append-only ledger, reversals and reconciliation | CA + owner policy; sandbox approval |
| GAP-009 | CRM identity/privacy | C/F | Design identity matching/merge, consent evidence, suppression, retention, export/erase and audit | Legal review + owner purposes; privacy tests |
| GAP-010 | Automation runtime | C | Design/build scheduler, worker, leases, retries, DLQ, dedupe, stale cancellation, pause/replay and telemetry | Provider approval only for live channels |
| GAP-011 | Provider adapter contracts | B/C/G | Research official docs; compare scopes, webhooks, sandbox, limits, costs, failure modes; draft adapters | Owner selects/accounts/connects; no false Connected state |
| GAP-012 | AI tool registry/metric catalogue | C | Define typed tools, permissions, formulas, lineage, freshness, eval datasets, thresholds, budgets and kill switch | Owner approval only for bounded actions; offline evals |
| GAP-013 | Deployment/operations runbook | B/C | Research runtime/hosting; implement env validation, CI/CD, logs, alerts, backup/restore, rollback and incident runbooks | Owner approves budget/region/RPO/RTO; staging/restore evidence |
| GAP-014 | Approved B3/photo binaries and fonts | D | Search authorized assets; verify exact artwork, hashes, dimensions, rights, font licenses and derivatives | Owner only if exact source inaccessible; originals verified in repo |
| GAP-015 | Public identity and massage service catalogue | E | Prepare structured draft config and source checklist; validate public evidence but do not treat as owner approval | Owner confirms; unpublished until activation |
| GAP-016 | Hours, shifts, rooms and resource rules | E | Build configurable models and validation; prepare decision brief | Owner confirms; no live availability while unknown |
| GAP-017 | Booking/cancellation/payment/refund policies | E/F | Research patterns; model versioning and immutable booking snapshots | Owner decides; CA/legal review where applicable |
| GAP-018 | GST, invoices and accounting | F | Gather current official references and prepare CA review pack | CA sign-off; tax config unset until approved |
| GAP-019 | Privacy, consent, retention and terms | F | Prepare data inventory, draft notices/flows and review pack | Legal review + owner approval |
| GAP-020 | Treatment suitability and escalation | F | Design conservative non-diagnostic intake/escalation | Qualified professional review; AI never decides suitability |
| GAP-021 | Provider credentials and production access | G | Prepare integration checklist, scope map, secret storage, revoke and sandbox plan | Account owner authorization; disconnected until verified |
| GAP-022 | UX task validation | H | Prepare role-based scripts/prototypes/evidence templates; run sessions when participants authorized | Real owner/staff/customer sessions |
| GAP-023 | Security/accessibility/load/recovery evidence | H | Build automated suites; prepare independent review and restore drill | Assessor/owner witness where required; reports/run artifacts |
| GAP-024 | Launch/support/operational acceptance | E/H | Prepare training, pilot, rollback, support and go-live checklist | Owner/staff acceptance and explicit launch approval |
| GAP-025 | Real data migration and consent provenance | E/F/H | Build dry-run/import validation/rollback tooling when authorized data is supplied | Owner export authorization + privacy review; synthetic data meanwhile |

### Ledger maintenance
Add newly found gaps using the next unused GAP ID. Never renumber or erase historical rows. Mark resolved rows with evidence and date. Merge duplicates with rationale. Link every gap to a task and release gate.

## 8. Task card and priority requirements

Use MUSE-TASK-CARD-TEMPLATE for each bounded task. Include task ID, priority, source requirement/domain/workflow/screen IDs, GAP IDs, branch/base HEAD, sources inspected, Muse research/decision/build/test work, approvals, dependencies, files/migrations/assets, acceptance criteria/test IDs, commands/results, commit/CI links, remaining risks, rollback and status.

P0: security/privacy/data integrity, identity/RBAC, DB/API, booking concurrency, money correctness, audit, recovery and safe real-booking vertical slice.  
P1: public website, CRM/growth, inventory/workforce, reporting and operational UX.  
P2: advanced AI, optimization, deep integrations and experiments after deterministic core is trusted.

Priority is not permission. Parallelize independent research, asset discovery, UX inventory, test harness and spikes. Serialize shared schema, auth, booking, finance, live providers and release.

## 9. Status and evidence vocabulary

Use only: Unknown, Researching, Draft, Blocked, Specified, Implemented, Tested, Verified, Approved, Released, Monitored.

A test status must identify the exact test, run, commit and result. Report failed/skipped/cancelled/queued checks accurately. A successful typecheck/build is not proof of product correctness. Never say production-ready or 100% without every applicable release gate and evidence.

## 10. Stop conditions

Stop only the affected operation for missing approval on destructive actions, production deployment, external publication, paid purchase, provider connection, live payment/refund or production data change; unverified business claims/prices/policies/tax; suspected secret/PII exposure; unsafe migration; scope expansion beyond massage-spa Phase 1; or uncertain identity of the exact approved B3 asset.

Continue independent safe work. Report the exact blocker, evidence searched, consequence, recovery and next action.

## 11. Mandatory start/end report

**Before work:** task ID, live branch/HEAD, source docs inspected, gaps being resolved, autonomous work, and only genuinely required approvals.

**After work:** files changed, GAPs/requirements advanced or closed, research sources, ADRs, commands/tests, CI links/status, commit SHA, remaining owner/professional/provider questions, blockers and next executable task.

Do not ask “what next?” when the repository already has an execution queue. Select the highest-priority dependency-safe task and proceed.

## 12. Binding first actions on adoption

1. Re-audit live branch/tree/HEAD/CI and reconcile GAP-001…GAP-025 against newer docs and implementation.
2. Expand this ledger with every discovered engineering, product, test, asset, security, legal, operational and launch gap.
3. Update MUSE-START-HERE, MUSE-EXECUTION-QUEUE-AND-ACCEPTANCE, IMPLEMENTATION-STATUS and PRODUCTION-READINESS-VERDICT so they all point here and agree.
4. Convert gaps into bounded task cards and execute in dependency order; do not stop after another planning document.
5. Prepare a concise owner decision batch only after research, containing only decisions that genuinely require owner confirmation.
6. Run relevant checks on the exact resulting HEAD and report evidence honestly.

**Product truth:** A substantial documentation handoff plus a limited frontend preview is not an operational spa OS. This protocol is an execution control, not evidence of implementation or production readiness.
