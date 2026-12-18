# 22-Domain Requirements Traceability Master — Black Scissor Spa OS

**Scope:** The complete single-business operating system for Black Scissor Spa. All D01–D22 are domains within this spa business, not other industries.
**Status:** Traceability baseline; code/API/database/screen/test evidence must be populated as implementation proceeds.
**Authority:** Complements, does not replace, the detailed domain specifications, API/data contracts, screen specification, workflow registry and QA matrix.

## Traceability contract

Every requirement must map to: requirement ID → domain → business outcome → actor → experience screen/route → API command/query → data entity → permission → workflow/event → failure/recovery → automated test → owner acceptance → release evidence.

Use stable IDs in this document. Do not renumber existing requirement IDs in source specifications; create a mapping when importing them. Missing implementation references are marked TBD, not invented. One requirement can map to several screens/tests, but each must have one accountable domain owner.

## Domain-by-domain coverage baseline

| Domain | Requirement IDs | Required capability / acceptance outcome | Workflow IDs | Primary acceptance tests |
|---|---|---|---|---|
| D01 Governance & configuration | BS-D01-001..005 | Business profile, policy versioning, settings, approvals, audit; changes permissioned and traceable | WF-001, WF-036 | Role matrix, config history, approval bypass denied |
| D02 Brand, website & digital presence | BS-D02-001..006 | Premium public site, verified content, SEO, accessibility, enquiry conversion; public claims evidence-backed | WF-002, WF-034 | Crawl/SEO, mobile, form persistence, no fabricated content |
| D03 Customer identity, CRM & consent | BS-D03-001..007 | Unified customer record, history, preferences, consent, dedupe, export/erase; no cross-customer access | WF-003, WF-004, WF-011 | Duplicate merge, consent revocation, IDOR, export/erase |
| D04 Leads, reception, calls & inbox | BS-D04-001..006 | Capture, qualify, assign, follow up and hand off enquiries; no lost lead | WF-004, WF-005 | Duplicate lead, failed call handoff, retry, audit |
| D05 Service catalogue, pricing & suitability | BS-D05-001..006 | Owner-controlled services, categories, price, duration, published status and approved suitability information | WF-006, WF-012 | Effective-date price, unavailable service, website/POS consistency |
| D06 Booking & availability | BS-D06-001..008 | Search, hold, confirm, reschedule, cancel and allocate capacity across staff/rooms/equipment | WF-007, WF-008, WF-009, WF-034 | Race tests, hold expiry, reschedule conflict, timezone |
| D07 Staff & workforce | BS-D07-001..007 | Profiles, roles, skills, shifts, attendance, leave and authorized commission/payroll export | WF-010, WF-033 | Skill/shift conflict, leave overlap, export permissions |
| D08 Rooms, equipment, facilities & hygiene | BS-D08-001..006 | Room/equipment registry, readiness, capacity, maintenance, hygiene and turnover | WF-007, WF-010, WF-035 | Unavailable room blocks booking, checklist and maintenance |
| D09 Front desk & service delivery | BS-D09-001..007 | Arrival, check-in, handoff, session status, notes with access limits, completion and turnover | WF-011, WF-012, WF-035 | Wrong-customer prevention, session transition, incomplete checklist |
| D10 POS, billing, payments & refunds | BS-D10-001..008 | Cart, invoice, discounts under policy, split tender, capture, refund, void and reconciliation | WF-013, WF-014, WF-016 | Duplicate capture, timeout, refund authorization, invoice totals |
| D11 Finance, ledger, expenses, tax & reconciliation | BS-D11-001..008 | Append-only financial records, expenses, tax configuration, daily close, cash/settlement reconciliation | WF-013, WF-014, WF-015, WF-018 | Balanced postings, reversal, tax sign-off, close variance |
| D12 Packages, memberships, gift cards & loyalty | BS-D12-001..006 | Issue, redeem, expire, renew and reconcile balances/benefits | WF-016 | Concurrent redemption, expiry, refund and balance integrity |
| D13 Inventory, procurement & suppliers | BS-D13-001..008 | Items, units, stock movements, consumption, counts, wastage, suppliers and purchase receiving | WF-017, WF-018 | Negative stock, concurrent consumption, count variance |
| D14 Marketing, Growth Studio & attribution | BS-D14-001..007 | Campaigns, audience, offers, social publishing, source attribution and conversion reporting | WF-019, WF-020 | Consent suppression, partial publish failure, attribution |
| D15 Customer Success, feedback, complaints & reputation | BS-D15-001..007 | Feedback, complaint cases, service recovery, review response, referral and retention | WF-021, WF-022 | SLA escalation, case closure, review compliance |
| D16 Communications & automation | BS-D16-001..008 | Templates, channels, reminders, follow-ups, schedules, durable jobs, retries and opt-out | WF-005, WF-009, WF-019, WF-023 | Opt-out race, duplicate dispatch, DLQ replay, quiet hours |
| D17 Analytics, reporting & BI | BS-D17-001..007 | Defined metrics, source lineage, freshness, role filtering, export and forecast | WF-024, WF-025, WF-036 | Formula reconciliation, stale/missing data, role filtering |
| D18 AI Copilot & Owner Personal Assistant | BS-D18-001..008 | Grounded answers, private owner scope, tool policy, approval, evaluation, budget/latency limits | WF-025, WF-026, WF-027 | Prompt injection, cross-role disclosure, repeated action, provider outage |
| D19 Integrations & partners | BS-D19-001..007 | Provider registry, OAuth/credentials, webhooks, health, retries, revocation and reconciliation | WF-028, WF-029 | Signature, token expiry, duplicate/out-of-order event, revoke |
| D20 Security, privacy, legal & compliance | BS-D20-001..009 | Authentication, authorization, consent, retention, data rights, audit, incident and compliance controls | WF-001, WF-003, WF-027, WF-030 | IDOR, privilege escalation, privacy lifecycle, audit coverage |
| D21 Cloud, DevOps, reliability & DR | BS-D21-001..008 | Environments, CI/CD, secrets, observability, backup/restore, rollback, incident response | WF-028, WF-031 | Restore drill, secret scan, alert delivery, rollback |
| D22 QA, monitoring, training & continuous improvement | BS-D22-001..008 | Test strategy, defects, release gates, monitoring, training, feedback and improvement loop | WF-032, WF-036 | Requirement coverage, regression, usability, release evidence |

The ID ranges above are reserved master IDs. During implementation, expand each into atomic requirements and preserve the stable prefix.

## Required traceability fields

| Field | Rule |
|---|---|
| Requirement ID | Stable BS-Dxx-nnn; no reuse |
| Source | Owner decision, approved policy, research source or existing spec path/heading |
| Outcome | Observable spa business result |
| Actor/role | Named role archetype and permission |
| Screen | Existing SCR ID and route; reconcile, do not duplicate |
| API | Contract name, method, schema and authorization policy |
| Data | Entity/table, ownership, retention and migration |
| Workflow/event | WF ID, state transition, event schema and idempotency |
| Failure | User-visible error, compensation, manual fallback and alert |
| Test | Unit/integration/E2E/concurrency/security/accessibility/performance/recovery |
| Acceptance | Owner or qualified reviewer and scenario |
| Evidence | Commit, CI run, environment, dataset, timestamp, report and reviewer |

## Cross-domain requirements (platform invariants)

- BS-X-001: One authoritative customer identity and consent lifecycle.
- BS-X-002: No double allocation of staff, room or equipment under concurrency.
- BS-X-003: Financial postings are immutable/reversal-based and reconcilable.
- BS-X-004: Inventory changes are ledger movements with actor and reason.
- BS-X-005: Outbound messaging enforces consent/opt-out at dispatch time.
- BS-X-006: Every privileged action is authorized server-side and audited.
- BS-X-007: AI cannot bypass permissions, policy, approval or idempotency.
- BS-X-008: Integration failures cannot corrupt internal source-of-truth records.
- BS-X-009: Every owner KPI exposes formula, source, freshness and completeness.
- BS-X-010: Core operations remain usable when AI or external providers fail.
- BS-X-011: Backups are proven by restore drills, not merely configured.
- BS-X-012: No real customer/staff PII, credentials or production exports in public Git.

## Current gap policy

Until code evidence exists, API/entity/screen/test references are not to be marked implemented. Muse must first reconcile this master with the existing 22-domain decomposition, domain completeness matrix, admin screen specification, backend/data/API contracts, workflow registry and test matrix. Report duplicate/conflicting requirements and propose explicit mappings; do not delete or silently rewrite existing requirements.

## Completion gate

A domain is not complete because its row is filled. It is complete only when all applicable requirements have a verified end-to-end path from user task to persisted state, permission, audit, failure recovery, automated test, operational monitoring and owner acceptance. Domain completion is the weakest required critical workflow, not an average score.


## Atomic requirement allocation — 2026-12-18
The first controlled atomic requirements are now allocated in `09-quality-assurance/ATOMIC-BUSINESS-REQUIREMENTS-REGISTER.md`:
- Four stable IDs per domain: BS-D01-001…BS-D22-004.
- Six cross-domain requirements BS-X-001…BS-X-006.
- Each requirement has an observable acceptance outcome and initial test ID.
- These are Designed requirements. They are not yet fully cross-linked to actual implemented API operations, physical DB tables, automated tests or owner acceptance.
- Preserve IDs; if source reconciliation finds duplicate/overlapping rules, map and supersede explicitly rather than renumbering.
