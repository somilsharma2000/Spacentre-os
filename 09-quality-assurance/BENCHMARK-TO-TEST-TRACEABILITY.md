# Benchmark-to-Test Traceability — Black Scissor Spa OS

Status: proposed targets and test mapping; none may be reported achieved without reproducible execution evidence.

## Measurement record
Each result records benchmark ID, requirement IDs, formula, threshold/severity, workload/dataset, environment/versions, method/tool, timestamp, percentile, result, reviewer, report/artifact, limitation, defect and release decision.

## Benchmark register
| ID | Metric | Proposed target | Test/evidence | Gate |
|---|---|---|---|---|
| BMK-001 | Core Web Vitals LCP p75 | ≤2.5s | Lighthouse + field RUM, device/network profile | Public release |
| BMK-002 | INP p75 | ≤200ms | RUM and key-flow interaction tests | Public release |
| BMK-003 | CLS p75 | ≤0.1 | Lighthouse/RUM across breakpoints | Public release |
| BMK-004 | Ordinary API read p95 | ≤500ms | k6/autocannon, documented data/concurrency | Pilot |
| BMK-005 | Availability lookup p95 | ≤1s | Staff/room/equipment constraint load test | Booking |
| BMK-006 | API write p95 | ≤1s excluding provider latency | API load test with DB/provider timings split | Pilot |
| BMK-007 | CI median duration | <10min; investigate sustained >15min | Last 20 comparable runs, median and p95 | Engineering health |
| BMK-008 | Double booking | Zero race-suite occurrences | Synchronized real PostgreSQL concurrency tests | Hard blocker |
| BMK-009 | Idempotency replay | One business effect | Replay booking/payment/webhook/message key | Hard blocker |
| BMK-010 | Provisional load | 10 staff sessions; 25 simultaneous availability checks | Synthetic scenario, not demand forecast | Pilot capacity |
| BMK-011 | Privileged audit coverage | 100% role/config/refund/export/consent/AI actions | Contract tests + audit reconciliation | Hard blocker |
| BMK-012 | Accessibility | WCAG 2.2 AA target | axe + keyboard/screen reader/manual review | Release |
| BMK-013 | Critical task usability | ≥90% completion; zero critical errors (proposed) | Moderated test with sample/task script | Pilot |
| BMK-014 | AI unauthorized disclosure/action | Zero critical incidents in eval suite | Adversarial, cross-role, prompt injection tests | AI blocker |
| BMK-015 | AI tool contracts | 100% schema-valid and approval-gated | Versioned tool/policy tests | AI blocker |
| BMK-016 | AI quality | Establish baseline, then approve thresholds | Groundedness, success, refusal, stale data, cost, latency | AI release |
| BMK-017 | Backup recovery | Meet owner-approved RPO/RTO | Isolated restore and integrity checks | Production blocker |
| BMK-018 | Queue recovery | No lost critical jobs; bounded retries/DLQ | Worker kill/replay/duplicate/poison tests | Pilot |
| BMK-019 | Payment reconciliation | Zero unexplained duplicate capture/refund | Gateway sandbox + ledger reconciliation | Hard blocker |
| BMK-020 | Privacy/access control | Zero unauthorized cross-customer/staff exposure | IDOR/RBAC/export/erase tests | Hard blocker |
| BMK-021 | Inventory integrity | No silent negative/overwritten stock | Concurrent consumption/count variance tests | Operations |
| BMK-022 | Messaging compliance | Zero sends after effective opt-out | Opt-out vs dispatch race, consent/quiet-hours tests | Hard blocker |

## Test implementation map
Unit: domain rules/state machines/pricing/tax/permissions. Integration: real PostgreSQL, outbox/inbox, webhooks, payment sandbox, queue. E2E: enquiry→booking→check-in→service→checkout→payment→reconciliation, self-service and daily close. Concurrency: booking/resources/stock/idempotency. Security: SAST, dependency/SBOM, secret scan, DAST, IDOR, privilege escalation, upload/export abuse. Accessibility: axe plus manual. Performance: reproducible synthetic load with p50/p95/p99 and error rates. Recovery: restore, queue replay, provider outage, rollback. AI: normal/ambiguous/missing/stale/adversarial/unauthorized/repeated action/hallucinated KPI/provider outage/budget cap.

## Severity
S0 Critical: exposure, unauthorized money movement, double booking, data loss, AI privilege bypass — stop release.
S1 High: core journey unusable, failed recovery, materially incorrect finance/stock, noncompliant messaging — stop affected release.
S2 Medium: workaround exists; owner accepts dated remediation.
S3 Low: minor cosmetic issue; track.
No internal target is an industry-certified benchmark. Standards such as OWASP ASVS Level 2 and WCAG 2.2 AA require applicability review; do not claim certification.

## CI gates
Formatting/lint/typecheck/build; unit/domain; migration and PostgreSQL integration; API/authorization contracts; E2E critical journeys; secret/dependency/SAST; accessibility/visual regression; performance smoke and scheduled load; AI evaluation when in scope; artifact upload with commit/environment/dataset versions. Never weaken/delete tests to get green CI. Quarantine flaky tests only with owner and expiry.

## Current evidence
Documentation defines proposed targets and test categories. Runtime backend, DB, load/security/accessibility/restore/AI evaluation suites are not evidenced complete. Update rows only with reproducible report and commit.


## 23. Standards and benchmark source register
- Core Web Vitals thresholds (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75): Google Search Console official metric definitions: https://support.google.com/webmasters/answer/9205520
- WCAG 2.2 conformance: W3C Recommendation and conformance requirements: https://www.w3.org/WAI/standards-guidelines/wcag/ and https://www.w3.org/TR/WCAG22/
- OWASP ASVS 5.0.0: stable release published 30 May 2025; use as a verification requirement catalogue, not a certification badge: https://asvs.owasp.org/
- Next.js production checklist and testing guides are linked in `TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md`.

Use the stable published standards, not bleeding-edge drafts, for release criteria unless an owner-approved ADR explicitly chooses otherwise. WCAG conformance applies to complete pages and all responsive variations; automated axe scans alone do not establish conformance. ASVS target level and applicable controls must be selected after threat modelling and AppSec review.
