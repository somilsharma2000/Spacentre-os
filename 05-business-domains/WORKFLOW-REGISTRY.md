# Black Scissor Spa OS — Canonical Workflow Registry

Scope: Black Scissor Spa only; all 22 domains are internal business capabilities of this one spa. This is a designed baseline, not evidence of implementation. Stable workflow IDs must not be silently renamed.

## Required workflow contract
Each workflow must specify: stable ID/version, business outcome, actor, trigger, preconditions, source-of-truth records, explicit states/transitions, server-side permissions, validation/invariants, sync/async steps, events, idempotency key, retry/timeout, compensation/manual recovery, notifications, audit events, privacy/retention, tests, owner acceptance and evidence.

## Canonical workflows

| ID | Domain(s) | Workflow | Main actor | Critical invariant |
|---|---|---|---|---|
| WF-001 | D01,D20 | Business configuration and policy change | Owner/Admin | Versioned, permission-checked, audited |
| WF-002 | D02,D14 | Website/content publishing | Owner/Marketing | Approved verified facts only |
| WF-003 | D03,D15,D20 | Customer identity, consent and privacy lifecycle | Front desk/Customer | Safe dedupe/merge; consent provenance |
| WF-004 | D04,D03 | Enquiry and lead capture/qualification | Reception | Persist, dedupe, assign owner and source |
| WF-005 | D04,D16 | Calls, WhatsApp and web reception | Reception | Approved knowledge; safe human handoff |
| WF-006 | D05,D01 | Service catalogue and pricing configuration | Owner/Manager | Effective-dated price/duration/tax rules |
| WF-007 | D06,D07,D08 | Availability and resource allocation | Reception/Customer | Atomic staff+room+equipment conflict check |
| WF-008 | D06,D03,D10 | Booking hold/create/confirm | Reception/Customer | Transactional, idempotent state change |
| WF-009 | D06,D10,D16 | Deposit, cancellation and reschedule | Reception/Customer | Owner-approved policy; payment reconciliation |
| WF-010 | D07,D08 | Staff shift, skill and capacity planning | Manager | No allocation outside skill/shift/capacity |
| WF-011 | D09,D03 | Customer arrival and check-in | Front desk | Correct customer/booking match |
| WF-012 | D09,D05,D08 | Treatment/service delivery | Therapist/Staff | Session checklist and room readiness |
| WF-013 | D10,D11 | POS checkout, invoice and payment | Front desk | Correct totals; idempotent capture |
| WF-014 | D10,D11 | Refund, void, reversal and cash close | Manager/Owner | Role-gated, reasoned, reconciled |
| WF-015 | D11 | Expenses, ledger and daily financial close | Owner/Finance | Balanced source-backed postings |
| WF-016 | D12,D03,D10 | Packages, memberships, gift cards and loyalty | Front desk | Atomic balance, expiry and eligibility |
| WF-017 | D13,D09,D11 | Inventory consumption, count and adjustment | Staff/Manager | Movement ledger; no silent overwrite |
| WF-018 | D13,D11 | Supplier purchase and goods receiving | Manager | Approved PO and quantity/invoice match |
| WF-019 | D14,D03,D16 | Campaign audience and dispatch | Marketing | Consent/suppression rechecked at send |
| WF-020 | D14,D02 | Social draft, approval and publishing | Marketing/Owner | Draft ≠ approved ≠ published |
| WF-021 | D15,D03 | Feedback, complaint and service recovery | Manager | Owner, SLA, escalation and resolution |
| WF-022 | D15,D14 | Review request and reputation response | Marketing/Owner | No fake reviews, gating or suppression |
| WF-023 | D16 | Reminder, follow-up and scheduled automation | System/Manager | Durable jobs, quiet hours, retries and DLQ |
| WF-024 | D17,D11,D06,D13 | KPI calculation and owner reporting | Owner/Manager | Formula, source, freshness and completeness |
| WF-025 | D17,D18 | Anomaly/leakage detection | Owner | Evidence-linked alert; no automatic ledger mutation |
| WF-026 | D18,D20 | AI Copilot question and evidence response | Authorized user | Role-filtered and source-grounded |
| WF-027 | D18,D20 | AI proposed action and approval | User/Owner | Preview, approval, authorization, idempotency |
| WF-028 | D19 | Provider connection and credential rotation | Owner/Admin | Explicit approval, least scope, revocation |
| WF-029 | D19,D16,D10 | Webhook ingest, dedupe and reconciliation | System/Admin | Signature verification and replay safety |
| WF-030 | D20,D03,D07 | Access, export, erasure and retention request | Owner/Admin | Identity check and lawful retention handling |
| WF-031 | D21 | Backup, restore, rollback and incident response | Technical Admin | Tested restore; declared RPO/RTO |
| WF-032 | D22 | Defect, regression and release gate | QA/Engineering | Requirement-linked tests and review |
| WF-033 | D07,D11 | Attendance, leave and payroll/commission export | Manager/Owner | Approved formulas and reconciliation |
| WF-034 | D02,D06,D03 | Customer self-service enquiry/booking | Customer | Own-record access; truthful booking status |
| WF-035 | D08,D09,D13 | Hygiene, maintenance and room turnover | Staff/Manager | Checklist evidence; unavailable room blocked |
| WF-036 | D01,D17,D22 | Owner briefing and action tracking | Owner | Source timestamp, accountable owner |

## Shared event and state rules
- State transitions are explicit and validated server-side; clients cannot set privileged states.
- Event envelope includes event ID/type/schema version, occurred/recorded timestamps, actor, correlation/causation IDs and minimal payload.
- Use transactional outbox for committed writes; consumers use inbox/deduplication.
- Retry transient errors with bounded exponential backoff/jitter. Poison messages enter a dead-letter queue with authorized replay.
- Never blindly retry payment capture/refund or external publishing; query provider state and reconcile first.
- Store timestamps in UTC; render in owner-confirmed business timezone. Asia/Kolkata is a planning assumption pending owner confirmation.
- Every workflow has manual fallback and safe degraded mode.

## Cross-domain invariants
1. One authoritative customer identity and consent record; merges audited and recoverable.
2. Booking allocation is atomic across staff, rooms and equipment.
3. Financial records are append-only/reversal-based, never silently overwritten.
4. Inventory is a movement ledger; adjustments require actor, reason and source.
5. Outbound messages re-check consent, opt-out, quiet hours and frequency caps at dispatch.
6. AI is read-only by default; writes require server authorization, preview, approval and idempotency.
7. Reports/public content never expose PII or fabricated business facts.
8. Provider failures cannot corrupt internal truth; reconciliation is mandatory.
9. Sensitive actions emit tamper-evident audit events.
10. Retention/deletion propagates to permitted processors and derived stores.

## Failure and recovery minimum
| Failure | Required behaviour |
|---|---|
| Concurrent booking | Transaction/constraint rejects conflict; refresh availability |
| Payment timeout/unknown result | Pending/reconciliation state; query provider before retry |
| Duplicate/out-of-order webhook | Verify signature, dedupe and reconcile |
| Worker crash | Durable job resumes safely; bounded retry and DLQ |
| Opt-out race | Recheck suppression immediately before dispatch |
| Resource becomes unavailable | Recompute; human resolution; no silent substitution |
| Database/provider outage | Safe degraded mode and manual runbook |
| AI outage | Core business workflows continue without AI |
| Restore/rollback | Verify integrity and reconcile external side effects |

## Completion definition
Implemented means server-side state machine and persistence exist. Tested means required automated tests pass. Verified requires environment, dataset, commit, reviewer and evidence. Released requires owner acceptance and release gates. Otherwise mark Planned, Designed, Blocked or Not evidenced.

## Owner discovery — never invent
Service catalogue/prices/durations; hours; staff identities/skills/shifts; room/equipment inventory; deposits/cancellation/refund rules; package terms; tax/invoice setup; payment/messaging providers; supplier catalogue/stock par levels; consent wording; retention; approval thresholds; peak workload; budget and launch date.
