# Master OS Upgrade & Implementation Plan

**Product:** Black Scissor Spa OS  
**Repository:** somilsharma2000/Spacentre-os  
**Purpose:** Safely evolve the existing single-business Spa OS into a proven foundation for a future reusable business framework.  
**Status:** Binding planning and execution baseline; not evidence of implementation.

## 1. Product strategy and release boundary

### Phase A — Build the real Black Scissor Spa OS
Deliver a usable, secure, reliable single-business operating system for one spa. Prioritize the actual operating lifecycle: attract → enquire → book → prepare → deliver service → bill/collect → follow up → retain → measure/improve.

### Phase B — Prove and stabilize
Run real owner/staff acceptance, observe workflows, fix operational failures, measure adoption and reliability, document configuration boundaries and remove hard-coded assumptions only where evidence supports it.

### Phase C — Extract a reusable framework
Only after Phase A/B evidence, extract reusable domain contracts, configuration, permissions, workflow definitions, integrations and industry-specific extensions. Multi-tenant SaaS is a separate owner decision, not an implied Phase A requirement.

## 2. Preserve-before-change protocol

1. Start from the latest approved PR branch; fetch and inspect the complete tree and working state.
2. Never force-push, reset, delete, rewrite history, merge PR #1, deploy or change repository visibility.
3. Keep the repository PUBLIC per owner decision; therefore commit no credentials, customer PII, staff private data, exports, private logs or production secrets.
4. Create a focused branch for each coherent change. Preserve existing approved documents and use additive updates where possible.
5. Before editing an existing file, read its full current content and identify its authority, dependencies and contradictions.
6. Update the canonical document, index/README links, decision register, implementation status, risk register and traceability where applicable.
7. Record superseded decisions; do not silently erase history.
8. Do not mark a document, mockup, placeholder, generated image or passing build as a working business feature.
9. Keep every change reviewable; no mass rewrite for stylistic preference.
10. Stop and report when a change would violate an owner-approved decision or needs a business/legal/financial decision.

## 3. Canonical product lifecycle domains

Use the canonical decomposition in `05-business-domains/COMPLETE-DOMAIN-DECOMPOSITION.md` and the matrix in `DOMAIN-COMPLETENESS-MATRIX.md`. Extend rather than duplicate it. Every domain must have:
- purpose, boundaries, owner/personas and business outcomes;
- subdomains and capabilities;
- end-to-end workflows and state machines;
- source-of-truth entities, data classification and retention;
- UI surfaces and all UX states;
- APIs/events, dependencies and integration contracts;
- roles, field/action permissions and approval rules;
- deterministic business rules and invariants;
- automation opportunities and prohibited automation;
- AI opportunities, confidence/evidence and human controls;
- failure modes, retries, idempotency, reconciliation and recovery;
- audit events, operational metrics and domain KPIs;
- test cases, acceptance criteria, runbooks and owner sign-off.

## 4. Cross-cutting platform capabilities

Treat these as shared platform services, not duplicated domain-specific implementations:
1. Identity, authentication, sessions and authorization.
2. Tenant/business boundary abstraction kept dormant until approved; Phase A is single-business.
3. Master data, identifiers, data dictionary and source-of-truth registry.
4. Workflow/event bus, outbox/inbox, durable jobs and scheduler.
5. Rules engine and automation execution policy.
6. AI gateway, retrieval/knowledge registry, tool registry and evaluations.
7. Approval inbox and delegated authority.
8. Notification and omnichannel delivery adapters.
9. Integration registry, credential vault, webhook verification and health checks.
10. Audit, observability, metrics, traces and alerting.
11. File/media asset registry and provenance.
12. Consent, privacy requests, retention and deletion propagation.
13. Feature flags, configuration, release and rollback.
14. Backup, restore, disaster recovery and incident management.
15. Reporting/metrics definitions and governed exports.

## 5. Intelligence and automation coverage model

For every capability, create an opportunity record with:
- trigger/event and eligible records;
- deterministic eligibility and business constraints;
- proposed action and expected measurable outcome;
- automation tier (assist, approved rule, bounded autonomy);
- owner/role allowed to configure, approve, execute and reverse;
- consent, quiet hours, frequency caps and opt-out checks;
- idempotency key, duplicate suppression and stale-event handling;
- retry policy, timeout, dead-letter queue and manual recovery;
- audit fields, evidence shown to operator and notification;
- failure mode, rollback/compensation and escalation;
- baseline, success metric, cost ceiling and kill switch.

Never automate merely because a task is repetitive. Check customer harm, legal constraints, financial risk, data quality, provider terms and reversibility.

## 6. Approval and autonomy policy

- A1 Assist: summarize, explain, classify, draft and recommend. No external side effect.
- A2 Rule-bound: execute only deterministic, pre-authorized, reversible actions within explicit limits (e.g. opted-in reminders).
- A3 Owner-approved: prepare a complete action preview; owner approves each action or a tightly bounded policy.
- Prohibited without separate explicit approval and specialist controls: money movement, refunds, ledger changes, price/policy changes, payroll, purchasing, public publishing/ad spend, customer data disclosure/deletion, staff disciplinary decisions, clinical/treatment suitability decisions and irreversible actions.

Authorization must be enforced server-side at execution time, not trusted from prompts or UI visibility. AI cannot grant itself permission. Log actor, approver, tool, inputs, policy, evidence, outcome and reversal reference.

## 7. Data and integration integrity

- One canonical record per business entity; no shadow CRM, booking database or stock ledger.
- Define ownership per field for every external sync.
- Use stable IDs, idempotency keys, optimistic concurrency/versioning and transactional invariants.
- Use transactional outbox/inbox for reliable event delivery.
- Verify webhook signatures, replay windows and provider event IDs.
- Reconcile provider and internal states; surface conflicts instead of silent last-write-wins.
- Build consent-aware deletion/retention propagation.
- Do not show Connected until authorized credentials/scopes and a live health check pass.

## 8. Delivery sequence and dependency gates

0. Repository/decision reconciliation and asset provenance.
1. Owner discovery: actual service menu, durations, prices, staff/skills/shifts, room/equipment mapping, hours, buffers, policies, tax advice, payment methods, suppliers, budget and launch scope.
2. Product/MVP: user journeys, role matrix, acceptance criteria, measurable outcomes.
3. Architecture: ERD, data dictionary, state machines, API/OpenAPI, event contracts, threat model and deployment decision.
4. Engineering foundation: lockfile, CI, lint/typecheck/unit tests, environment validation, secrets handling, database migrations, auth/RBAC, audit.
5. Core vertical slice: service catalogue → availability → booking → front desk → service completion → POS/payment record → follow-up.
6. Resource/workforce and inventory flows; concurrency, stock ledger and reconciliation.
7. Finance, reporting and operational dashboards.
8. Public website and enquiry/booking integration using verified content and real backend.
9. Durable automation and provider adapters, sandbox first.
10. AI Copilot after deterministic rules, RBAC, audit and approval exist.
11. Security, accessibility, performance, restore, UAT, training and release.
12. Stabilize and measure before reusable framework extraction.

No phase may skip its acceptance gate because a deadline or agent says it is complete.

## 9. Required project registers

Keep these synchronized:
- Decision Register: owner decisions, rationale, status and supersession.
- Risk Register: probability, impact, mitigation, owner and trigger.
- Research Register: source, publisher, date, claim, expiry/recheck date.
- Requirements Traceability Matrix: requirement → spec → code → test → evidence.
- Asset Catalogue: provenance, hash, dimensions, rights, approval and use.
- Automation Register: trigger, policy, limits, failure and metrics.
- Integration Register: provider, scopes, data flow, owner, health and revocation.
- Implementation Status: exact status and evidence.
- Change Log: change, rationale, files, tests, migration and rollback.
- Open Questions Register: decision needed, decision owner and blocking phase.

## 10. Five-value feature gate

Every proposed feature must state:
1. Time/effort saved (measured or explicitly unknown).
2. Tool/subscription consolidation (verified or unknown).
3. Ease of use/training burden.
4. Business outcome and baseline/measurement plan.
5. Feasibility, trust, risk, maintenance and total cost.

Reject or defer features with no clear user/business outcome, duplicate data, hidden recurring cost, unsupported API assumptions or no owner for operation.

## 11. Definition of done

A domain/feature is complete only when requirements, UX states, server-side permissions, data model, API/events, audit, deterministic rules, failure/recovery, privacy, automated tests, operational monitoring, runbook, documentation and owner acceptance are evidenced. Status must be one of Planned, Designed, Implemented, Tested, Verified, Released, Monitored. Include evidence links/commit/test output; otherwise mark Not evidenced or Blocked.

## 12. Stop conditions

Stop before implementation when business policy, legal/tax classification, source data, permissions, external API access, irreversible action, budget or security boundary is unknown and materially affects correctness. Continue independent safe work; list the exact decision needed. Never fill the gap with invented defaults.
