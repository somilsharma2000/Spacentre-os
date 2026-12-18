# Staffing Plan & Engineering Benchmarks — Black Scissor Spa OS

Status: planning baseline only. No staff are claimed hired, no candidates assessed, and no budget/schedule approved. Scope is one dedicated spa business. Actual demand and budget are unknown.

## Recommended lean delivery team

| Capability | Allocation during active build | Required evidence/experience | Accountability |
|---|---:|---|---|
| Product lead / business analyst | 0.5–1 FTE | 3+ years product delivery; discovery and acceptance criteria | Scope, priorities, traceability |
| Spa operations SME | 0.1–0.2 FTE | Real spa/salon front desk and service operations | Validate booking, rooms, services, policies |
| UX/UI designer | 0.5 FTE early; 0.2 later | 3+ years responsive product UX; usability testing | Journeys, design system, WCAG |
| Senior full-stack engineer | 1 FTE | 5+ years production TypeScript/web apps | Frontend, architecture, server boundaries |
| Backend/database engineer | 0.5–1 FTE | 4+ years transactional systems/PostgreSQL | Schema, APIs, booking/payment integrity |
| QA automation engineer | 0.5 FTE from sprint 1; 1 near release | 3+ years test automation | Independent E2E, concurrency, regression |
| DevOps/SRE | 0.1–0.3 FTE | CI/CD, monitoring, backup/restore, incident response | Environments, deploy, recovery |
| AppSec/privacy specialist | Time-boxed design and pre-release reviews | OWASP, IAM, privacy engineering | Threat model and independent review |
| CA/finance reviewer | 2–5 review sessions (estimate) | Indian GST/accounting practice | Tax, invoices, ledger, refunds |
| AI engineer + AI security reviewer | Defer until core is stable; then 0.2–0.5 FTE | Retrieval, tool calling, evals, prompt-injection defence | AI runtime, safety, cost/quality |
| Growth/SEO specialist | 0.1–0.3 FTE after location/domain verification | Local SEO, GBP, analytics | Acquisition and measurement |
| Devil's advocate / project guardian | 0.1 FTE equivalent | Risk, evidence and scope governance | Challenge assumptions, status accuracy |

FTEs are planning allocations, not quotes or commitments. Compatible roles can be combined in an MVP, but the feature author must not be sole approver for security, privacy, finance, booking integrity or AI action changes.

## Hiring sequence
1. Product/business analyst + spa SME for owner discovery.
2. UX designer to validate staff/customer flows.
3. Senior full-stack + backend/database capability after MVP and stack lock.
4. QA automation from the first implementation sprint.
5. Fractional DevOps and AppSec before staging with real data.
6. CA/legal review before invoice, tax, consent and privacy launch.
7. AI engineer only after deterministic workflows and permissions pass.
8. Growth/SEO after address, official identity and domain are verified.

## Candidate scorecard (internal rubric, not industry certification)
- Production portfolio and verifiable references: 20
- Technical depth and domain fit: 20
- Testing/verification discipline: 20
- Security/privacy mindset: 15
- Maintainability/documentation: 10
- Communication/ownership: 10
- Cost/practical fit: 5
Suggested threshold 75/100, with no score below 3/5 in security, testing or communication. Use synthetic-data practical tasks; sign IP/confidentiality terms before repository access.

## Proposed engineering acceptance benchmarks (not current results)

### CI and delivery
- PR checks: install, lint, typecheck, unit tests, production build.
- Real committed lockfile; use npm ci in CI. Do not fabricate lockfiles.
- Median CI target <10 minutes; investigate sustained >15 minutes.
- Release evidence: commit, environment, test report, reviewer and rollback plan.
- Secret/dependency scanning; no PII, tokens or production exports in Git.

### Performance
- Core Web Vitals at 75th percentile: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.
- Under a declared staging workload: ordinary read API p95 ≤500ms; availability query p95 ≤1s; write command p95 ≤1s excluding provider latency.
- Until owner volume is known, a provisional synthetic load test may use 10 concurrent staff sessions and 25 simultaneous availability checks; label as a test fixture, not a forecast.
- No unbounded list/export or full-table scan in normal staff workflows.

### Integrity
- Zero double-bookings in race tests.
- Idempotency replay proves one business effect for booking, payment, refund, entitlement and stock commands.
- Database constraints enforce resource overlap; UI checks alone are insufficient.
- Test business-day boundaries, timezone and buffer rules.

### Security and privacy
- Map controls to OWASP ASVS 5.0; target Level 2 as an internal baseline pending independent applicability review.
- Every object-ID API has negative tests for wrong user, role and object scope.
- MFA for owner/Super Admin; server-side authorization on every protected operation.
- No unresolved critical/high security issue at release without documented risk acceptance and compensating controls.
- 100% audit coverage for privileged config, role, refund, export, consent and AI action events.
- No phone/email, treatment notes, tokens or free-text messages in analytics/general logs.

### UX and accessibility
- WCAG 2.2 AA target, automated and manual keyboard/screen-reader review.
- Test actual front desk tasks: find customer, book, reschedule, arrival, complete service, payment, day close.
- ≥90% task completion in moderated post-onboarding tests is a proposed product target; record median time and error rate.
- No hover-only critical interaction; responsive mobile staff workflows and explicit offline/error states.

### AI
- Zero critical unauthorized disclosures/actions in release-blocking test set.
- 100% tool schema validity and approval-gate enforcement in contract tests.
- Evaluate normal, ambiguous, missing-data, adversarial, stale-source, prompt-injection and provider-outage cases.
- Track groundedness, task success, unsafe-action rate, refusal correctness, p50/p95 latency and cost per feature/model/prompt version.
- A critical safety failure blocks release regardless of aggregate score.

## Measurement discipline
Record method, environment, workload, dataset, versions, date, result and reviewer. Do not equate build success with performance/security/UX validation. Coverage percentage alone is not a quality proof.

## Primary references checked 2026-12-18
- Next.js production checklist: https://nextjs.org/docs/app/guides/production-checklist
- npm ci: https://docs.npmjs.com/cli/npm-ci/
- package-lock: https://docs.npmjs.com/cli/configuring-npm/package-lock-json/
- OWASP ASVS 5.0: https://asvs.owasp.org/
- OWASP API BOLA: https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/
- WCAG 2.2: https://www.w3.org/TR/WCAG/
- Core Web Vitals: https://web.dev/articles/vitals
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework

## Current status
No personnel are confirmed hired, no candidates assessed, no cost proposal approved, and none of these proposed benchmarks has been executed.

---
## Expanded product delivery roles — aligned with the master directive

The expanded operating model adds product and business capabilities that were not explicit in the initial engineering staffing table. These are role capabilities, not hired people or confirmed agent deployments.

| Added role | When needed | Responsibility | Guardrail |
|---|---|---|---|
| Owner Personal Assistant / Chief of Staff | Early, limited scope | Private owner task inbox, briefing drafts, decision/follow-up tracking and personal-vs-business separation | No access to unrelated personal accounts/data unless explicitly connected and approved; never expose owner-private data to staff/customer views |
| Customer Success & Client Experience Lead | Discovery and pilot onward | Customer journey, feedback/complaint triage, support content, service recovery workflow and customer portal acceptance | No invented feedback, no unauthorized customer outreach, no refund/medical promises |
| Spa Operations / SOP Analyst | Discovery through rollout | Front desk, therapist, room turnover, shift handover, exception paths and training SOPs | Must validate with owner/staff; AI personas are hypotheses only |
| Workforce & Resource Planner | Booking/workforce build | Skills, shifts, breaks, leave, room/equipment capacity and utilization rules | No invented staff skills, shifts or commission |
| CRM / Reception & Telephony Specialist | CRM/call phases | Lead intake, customer identity, consent, missed-call callback, follow-up SLA and inbox | No marketing dispatch without channel-specific consent and send-time checks |
| Communications / Automation Engineer | Automation phase | Outbox, queues, scheduler, templates, retry/DLQ, opt-out and kill switch | Provider delivery must be verified; no false "sent" status |
| Data / Analytics Engineer | Data foundation onward | Metric definitions, event dictionary, source lineage, reporting and reconciliation | Analytics is not source of truth for bookings/payments |
| Integration / Partner Engineer | Integration phase | Provider adapters, OAuth, webhooks, scopes, health checks and disconnect | Real connection only after owner authorization and live health check |
| AI Product / Evaluation Engineer | After core workflows | Copilot, voice, retrieval, eval sets, tool policy and cost/latency controls | Read-only → drafts → approval-gated actions; no unrestricted agent access |
| Independent Architecture / Devil's Advocate | Throughout | Challenge complexity, lock-in, cost, risk, evidence and failure recovery | Must not be the sole implementer/approver of high-risk changes |

### Virtual team vs human staffing

- Muse may coordinate these specialist workstreams as bounded agent roles if its runtime supports them. Do not claim separate agents are running unless actually instantiated and observable.
- A single coding agent can sequence work by role; this does not create parallel capacity or replace independent human review for security, tax, privacy and production release.
- Combine compatible roles for MVP, but preserve independent review for QA, AppSec, CA/legal and high-risk changes.
- Staffing allocation, hiring, quotes and timelines require workload discovery and budget approval; do not infer them from role count.
- Owner Personal Assistant is a distinct private scope. Spa Business Copilot and Customer Success use business/customer permissions; personal memory and private owner tasks are not shared.
- Customer Success is a spa customer experience function, not an external agency/client workspace or multi-tenant SaaS feature.

See MASTER-AGENT-EXECUTION-DIRECTIVE.md sections 20.2–20.10 for the binding team charter, architecture tree, work distribution, autonomy levels, customer feedback loop and handover report.
