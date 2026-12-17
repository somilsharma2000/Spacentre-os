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
