# Final Pre-Muse Readiness Gates — Black Scissor Spa OS

Purpose: single checklist before unrestricted implementation-agent handoff. This is not a claim all gates passed. Repository remains the single source of truth.

## Verified baseline as of 2026-12-18
- Frontend: Next.js App Router shell exists; module pages remain placeholders.
- GitHub Actions run 25 passed dependency install, TypeScript typecheck and production build: https://github.com/somilsharma2000/Spacentre-os/actions/runs/50160213276
- CI workflow exists. Interim fix disables npm cache because no committed lockfile was found.
- Browser/E2E, accessibility, performance, security, concurrency and business workflow tests: not evidenced.
- Backend/database/auth/RBAC/business workflows/AI runtime: not verified as implemented.
- External providers: not connected by design.
- Business facts owner-reported: 3 rooms, 5 staff, categories spa/salon/skincare/beauty.
- Working address: owner selected the existing signboard transcription on 2026-12-18. Map pin, postal code, current phone ownership, entrance/parking and hours remain unverified.

## Gate A — Repository and reproducibility
- [x] Current source tree and CI inspected.
- [x] CI lockfile-cache failure diagnosed and interim fix committed.
- [x] GitHub Actions references pinned to observed full commit SHAs; workflow concurrency cancellation and 15-minute job timeout added.
- [ ] Review pinned action SHAs on scheduled maintenance and update only after changelog/security review.
- [x] Two subsequent runs passed (24 and 25).
- [ ] Generate real package-lock.json with project npm toolchain and commit it.
- [ ] Switch CI to npm ci and enable lockfile-based cache.
- [ ] Add lint/test scripts only with real dependencies/config.
- [ ] Add secret scanning, dependency review and vulnerability reporting.
- [x] Owner explicitly chose PUBLIC visibility on 2026-12-18. Do not change visibility without separate explicit instruction.
- [ ] Add CODEOWNERS and required branch checks if permissions/plan allow.
- [ ] Remove stale or contradictory audit statements.

## Gate B — Business and product
- [x] Single-business product scope.
- [x] Initial navigation and domain map.
- [ ] Confirm legal/trading name if different; verify map pin, postal code, phone ownership, domain, hours and entrance/parking. Address transcription source is selected; map/contact verification remains open.
- [ ] Confirm exact service catalogue, inclusions, prices, durations, buffers, add-ons and approved suitability text.
- [ ] Confirm staff roles, skills, shifts, leave, commission and permissions.
- [ ] Confirm room/equipment capacity, compatibility, cleaning and maintenance.
- [ ] Confirm booking, deposit, late, cancellation, no-show, reschedule, refund and package policies.
- [ ] Confirm payment methods, invoice/tax with CA, stock and supplier practices.
- [ ] Lock MVP and explicitly defer advanced scope.

## Gate C — Design and usability
- [x] Brand brief and frontend shell.
- [ ] Approve final vector logo and export set; current generated concepts are not vector master assets.
- [ ] Approve palette, typography, components and breakpoints.
- [ ] Prototype customer booking and front desk journeys.
- [ ] Owner/staff usability tests.
- [ ] WCAG 2.2 AA automated + manual keyboard/screen-reader review.

## Gate D — Architecture
- [ ] Lock hosting/runtime/region based on privacy, reliability and cost.
- [ ] Lock PostgreSQL provider/version, migration tool, transaction and backup plan.
- [ ] Lock API contracts, authentication/session approach, object storage and job strategy.
- [ ] Reviewed ERD, dictionary, indexes/constraints, state machines and OpenAPI.
- [ ] Outbox, queue, idempotency, retry, DLQ and reconciliation design.
- [ ] Environments, secrets, redacted logs, metrics and incident response.

## Gate E — Security and privacy
- [ ] Threat model and data-flow diagram.
- [ ] MFA, server-side RBAC and object authorization.
- [ ] OWASP ASVS 5.0 mapping.
- [ ] Data inventory, purpose/consent, retention and deletion workflows.
- [ ] Vendor/processor and legal/CA review.
- [ ] BOLA/BFLA negative tests, secret/dependency scans.
- [ ] Independent AppSec review before production.

## Gate F — AI
- [x] AI charter and detailed governance/evaluation specification.
- [ ] Keep AI disabled/read-only until core workflows and permissions pass.
- [ ] Knowledge source registry and owner approval lifecycle.
- [ ] Tool schemas, authorization and approval gateway.
- [ ] Versioned synthetic evaluation and adversarial tests.
- [ ] Cost/latency budgets, fallback and deterministic degradation.
- [ ] Independent AI security review before write-capable tools.

## Build order after handoff
1. Lockfile, reproducible environment, lint/test/CI and preview deployment.
2. Authentication, MFA, authorization, role matrix and audit.
3. Database migrations, business configuration and test fixtures.
4. Services, staff/skills/shifts, rooms/equipment and policies.
5. Booking engine, overlap constraints, transactions and concurrency tests.
6. Customer/CRM, lead lifecycle, consent and history.
7. Front desk, arrival, service completion and tasks.
8. POS, payment adapter, append-only ledger, refunds and reconciliation.
9. Inventory, consumption, procurement.
10. Durable reminders/automation, outbox, workers, DLQ, replay and opt-out.
11. Reports and owner command center from reconciled data.
12. Website, SEO and consent-aware analytics.
13. AI read-only insights/drafts; then evaluations and security review.
14. Final provider OAuth/credentials and live integration tests.
15. Staging UAT, staff training, restore drill, incident simulation, rollback and owner launch approval.

Do not parallelize dependencies just to look fast. Synthetic fixtures may support UI work but must never be represented as live data.

## Proposed targets (not achieved results)
- Core Web Vitals p75: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.
- API p95 under declared staging load: read ≤500ms, availability ≤1s, write ≤1s excluding provider latency.
- CI median <10 minutes; investigate sustained >15 minutes.
- Zero double-bookings and duplicate financial effects in race/replay suites.
- 100% privileged mutations audited.
- Zero critical unauthorized AI actions/disclosures in release-blocking tests.
- WCAG 2.2 AA target.
- ≥90% completion in moderated front desk task tests after onboarding.

Only Core Web Vitals thresholds are external Google-published thresholds; the rest are proposed product targets. No performance, security or usability benchmark has been run.

## Owner inputs (ask in small batches)
1. Verify selected address transcription against map pin; confirm business identity and current phone ownership.
2. Services, prices, durations.
3. Staff roles, skills and shifts.
4. Hours and booking/cancellation/deposit policies.
5. Payment, tax/invoice and CA process.
6. Budget, hosting constraints and monthly operating cost.

If inputs are unavailable, build safe unconfigured scaffolding only.

## Handoff decision
NOT READY for unrestricted end-to-end autonomous implementation. READY for bounded, small implementation tasks with tests, evidence and stop conditions.
Recommended first task: lockfile + npm ci + lint/test foundation + CI security hygiene. Do not start payments, live messaging, AI write tools or public launch before their gates.

## Sources checked 2026-12-18
- Next.js production checklist: https://nextjs.org/docs/app/guides/production-checklist
- npm ci and lockfile: https://docs.npmjs.com/cli/npm-ci/ and https://docs.npmjs.com/cli/configuring-npm/package-lock-json/
- OWASP ASVS 5.0: https://asvs.owasp.org/
- OWASP API Security: https://owasp.org/API-Security/editions/2023/en/0x00-header/
- WCAG 2.2: https://www.w3.org/TR/WCAG/
- Core Web Vitals: https://web.dev/articles/vitals
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework
- NIST GenAI Profile: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- Google Cloud idempotency patterns: https://docs.cloud.google.com/spanner/docs/queues/queues-at-most-once


## Owner decision reconciliation — 2026-12-18
- Repository visibility is PUBLIC by explicit owner choice. No visibility change is authorized.
- Working address is the existing signboard transcription selected by the owner. Remaining location checks are map pin, postal code, current ownership of 0141-2236455 and 9664332173, entrance/parking and opening hours.
- This document remains a readiness checklist, not evidence that its gates have passed. The repository contains a preview shell; backend, auth, database and business workflows remain unimplemented per latest audit.
