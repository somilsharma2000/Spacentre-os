# Three-Layer OS Completeness & Gap Audit

**Date:** 2026-12-18  
**Scope:** Black Scissor Spa OS only.  
**Status:** Documentation audit; no implementation or production verification is implied.

## 1. Important terminology — do not confuse product layers with delivery phases

The product has **three connected experience/business layers**:

1. **Operations Layer** — run the spa every day: governance, services, resources, staff, bookings, front desk, service delivery, POS, finance, inventory, customer records and operational controls.
2. **Growth Layer** — acquire and retain customers: brand, public website, SEO/GEO, leads, reception, campaigns, social media, communications, reviews, referrals, memberships and conversion/retention.
3. **Intelligence Layer** — understand and improve the business: analytics, owner briefing, reporting, forecasting, anomaly/leak detection, recommendations, AI Copilot, private Owner Personal Assistant and continuous improvement.

These are not three sequential project phases. They are connected product layers sharing one identity, data, workflow, permission, audit and integration foundation. Quality, security, privacy, accessibility, reliability and evidence governance are cross-cutting controls across all three.

Delivery is separately dependency-ordered in `10-roadmap/PHASE-ROADMAP.md` (Phase 0–11) and `13-final-audit/MASTER-AGENT-EXECUTION-DIRECTIVE.md` (execution phases A–M). Do not rename or collapse these into the three product layers.

## 2. Existing coverage verified in repository

| Area | Existing canonical source | Audit finding |
|---|---|---|
| Product mission, scope, governance | Project Constitution, Master Product Blueprint | Documented baseline; owner discovery and implementation remain incomplete |
| Three-layer product concept | Domain decomposition, Master Product Blueprint, this audit | Previously described across documents; now explicitly normalized here |
| Operations | Complete Domain Decomposition D01–D13 plus supporting domains | Broad specification coverage; not implemented end-to-end |
| Growth | D02, D03, D04, D14–D16 plus website/SEO/analytics specs | Broad specification coverage; content, accounts and provider access remain unverified |
| Intelligence | D17, D18, AI governance/evaluation and reporting specs | Design baseline; runtime, evaluations and live data not implemented |
| Business workflows | CORE-WORKFLOWS, lead lifecycle, booking integrity, roadmap, domain specs | Multiple workflow specifications exist; one canonical workflow catalogue/state-machine index and traceability reconciliation still required |
| Experience layer | UX/navigation, role/persona specs, 22-screen admin spec, public website spec, visual system | Screen coverage is broad; validated usability and high-fidelity approved screen set are incomplete |
| Brand/creative | Brand DNA, final visual lock, creative/UI system, asset manifest | Direction documented; exact approved binary asset ingestion/provenance and final exports still require evidence |
| Engineering architecture | Architecture baseline, frontend/backend specs, data/API contracts | Proposed/documented; stack decisions, ERD/OpenAPI and executable implementation gates remain open |
| Benchmarks/team | Staffing Plan & Engineering Benchmarks, team charters, agency blueprint | Role capabilities and proposed measurable thresholds exist; not industry certification, executed tests, hires or approved budget |
| Quality/release | Failure catalogue, release gates, traceability matrix, persona acceptance | Test design and gates exist; test matrix coverage and execution evidence incomplete |
| Automation/AI | Automation engine, AI charter/governance/evaluation, new domain matrix | Opportunity and guardrail coverage expanded; no runtime execution evidence |
| Integrations | Integration strategy and Hub/two-way sync spec | Contracts and controls documented; no live providers connected |
| Security/privacy/compliance | Security baseline, research addenda, legal/tax references | Design input only; independent legal/CA/AppSec validation and implemented controls remain open |
| Operations/DevOps | Production readiness/DevOps, incident, backup/restore specs | Requirements documented; deployed environment and restore evidence not demonstrated |
| Agency handover | Agency delivery blueprint and task template | Roles/checklists/reporting exist; specialist human approvals remain required |

## 3. Three-layer capability completeness checklist

### Operations Layer
- [x] Business governance/configuration domain identified.
- [x] Service catalogue/pricing, staff/workforce, rooms/equipment, booking, check-in/service delivery, POS, finance, packages, inventory, customer and operational domains specified.
- [x] Shared permission, data, audit, booking integrity and failure/recovery requirements documented.
- [ ] Owner-confirmed service menu, prices, duration, staff skills/shifts, room/equipment mapping, policies, hours, tax/payment rules and supplier data.
- [ ] Approved ERD, data dictionary, state machines and executable API contracts.
- [ ] Secure auth/RBAC/audit and database migrations implemented/tested.
- [ ] End-to-end operational vertical slice tested under concurrency and failure.
- [ ] Owner/staff UAT and operational runbooks accepted.

### Growth Layer
- [x] Brand, website, SEO/GEO, lead capture, reception, CRM, social/growth, communications, reviews, campaigns and customer success domains identified.
- [x] Website route and website↔OS sync requirements specified.
- [x] Consent, opt-out, approval, attribution and no-fake-social-proof guardrails documented.
- [ ] Exact accepted B3 and photography binaries ingested, hashed and catalogued in repo.
- [ ] Owner-verified domain, official channels, phone ownership, location pin, hours, real services, policies and approved copy.
- [ ] High-fidelity responsive public website and validated admin experience.
- [ ] Real forms, CRM, consent and booking flow backed by authoritative OS APIs.
- [ ] Official provider permissions, sandbox tests, delivery/reconciliation and live health checks.
- [ ] Real customer journey usability, conversion baseline and post-launch measurement.

### Intelligence Layer
- [x] Analytics/reporting, owner daily briefing, anomaly/leak detection, AI Copilot, private Owner Personal Assistant and improvement loop identified.
- [x] Evidence, confidence, privacy separation, approval and prohibited-action controls documented.
- [x] Proposed AI quality, safety, latency and cost metrics listed.
- [ ] Canonical metric dictionary, source lineage, freshness and access-filter implementation.
- [ ] Real data-backed dashboards and reconciliation tests.
- [ ] Evaluated knowledge registry, retrieval, tool registry and model/provider fallback.
- [ ] Versioned AI eval dataset covering normal, ambiguous, missing, stale, adversarial and prompt-injection cases.
- [ ] Zero critical unauthorized disclosure/action in release-blocking suite.
- [ ] Owner/staff override, audit, cost ceiling, kill switch and drift monitoring proven.
- [ ] Post-launch improvement backlog measured against baseline and outcomes.

## 4. Cross-cutting quality improvement plane

Quality is not a fourth disconnected app. It is a mandatory control plane for Operations, Growth and Intelligence:
- Product correctness: requirement traceability, acceptance criteria, domain invariants.
- Experience quality: usability, task completion, time/error measurement, responsive design and accessibility.
- Engineering quality: reproducible builds, code review, type/lint/test, migrations and maintainability.
- Data quality: provenance, validation, deduplication, freshness, reconciliation and deletion.
- Security/privacy: threat model, least privilege, consent, retention, incident handling and independent review.
- Reliability: timeouts, retries, idempotency, DLQ, observability, backup/restore, rollback and DR.
- AI quality: groundedness, evaluation, authorization, refusal correctness, cost/latency and drift.
- Business quality: operational KPIs, customer feedback, leakage/waste, staff adoption and measured outcomes.
- Continuous improvement: baseline → hypothesis → owner-approved experiment → measurement → decision → documented learning.

Each release must have a quality evidence pack; no quality claim is accepted from screenshots or build success alone.

## 5. Benchmark coverage and limits

The repository already contains proposed numeric targets in `STAFFING-PLAN-AND-ENGINEERING-BENCHMARKS.md`, including:
- Core Web Vitals: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75.
- API p95 targets under declared staging workload.
- CI median target under 10 minutes; investigate sustained >15 minutes.
- Zero double-bookings in race tests and one effect under idempotency replay.
- OWASP ASVS 5.0 Level 2 internal target, pending applicability review.
- 100% audit coverage for listed privileged events.
- WCAG 2.2 AA target and proposed ≥90% moderated task completion.
- AI safety, tool-schema and approval-gate release tests.

These are proposed acceptance thresholds, not current results, and are not all external industry benchmarks. The benchmark document needs explicit traceability from each threshold to requirement, measurement method, environment, owner, release gate and actual test evidence.

## 6. Specific gaps found in the documentation system

1. **No single three-layer map:** Operations/Growth/Intelligence concepts existed across several documents but were not previously consolidated as the explicit product architecture. This audit now establishes that distinction.
2. **Phase terminology risk:** delivery phases A–M / 0–11 could be confused with product layers. This document explicitly separates them.
3. **Workflow source fragmentation:** booking, lead, automation, core workflow and domain docs overlap. A canonical workflow registry with stable IDs, state diagrams, trigger/actor/permission/data/event/failure/test links is still needed.
4. **Experience evidence gap:** 22 screen specs and persona models exist, but no evidence of completed high-fidelity screen-by-screen designs, validated user testing or actual implemented screens.
5. **Benchmark traceability gap:** numerical targets exist but are not yet all mapped into executable CI/load/accessibility/security/AI tests and release gates.
6. **Requirements traceability gap:** current matrix is a test-design baseline; it does not yet provide exhaustive row-level mapping for every one of 22 domains and every workflow.
7. **Asset gap:** accepted creative direction is documented, but repository binary ingestion and checksum evidence are still pending. The rejected malformed logo attempt must not replace B3.
8. **Business discovery gap:** critical real operating facts remain unconfigured; implementation must not invent them.
9. **Implementation gap:** code remains a small preview shell; backend, database, auth, real workflows, integrations and production deployment are not demonstrated.
10. **Independent review gap:** AppSec, CA/legal, spa operations and real customer/staff usability sign-offs cannot be simulated by Muse or documentation.

## 7. Required next documentation tasks

- Create a canonical Workflow Registry with stable IDs and state diagrams, linked to domain specs and test IDs.
- Expand Requirements Traceability Matrix to every domain/capability/workflow/role/screen/API/event/failure/test/release evidence.
- Add benchmark-to-test mapping with target, method, environment, threshold, severity and owner.
- Add experience validation plan per persona/task, including baseline, task success, completion time, error rate and accessibility checks.
- Add a three-layer navigation map showing each module, role entry point and cross-layer data dependency.
- Reconcile all existing documents and remove stale contradictions by marking superseded content, not deleting history.
- Update Implementation Status only when executable evidence exists.

## 8. Final audit verdict

**Specification coverage:** broad and substantial, not yet fully normalized or exhaustively traceable.  
**Three-layer product architecture:** now explicitly mapped; detailed cross-layer module ownership and navigation map still needed.  
**Benchmarks:** proposed targets documented; not executed and not fully test-linked.  
**Experience layer:** screen/persona specifications exist; validated designs and user testing remain incomplete.  
**Workflow layer:** multiple detailed workflows exist; canonical registry and full traceability remain incomplete.  
**Application implementation:** preview shell only; production OS not implemented.  
**Production readiness:** NOT READY.  
**Unrestricted Muse handoff:** NOT READY. Bounded, evidence-gated tasks only.



## 9. Audit delta — canonical artifacts added (2026-12-18)

The following documentation gaps have been partially closed on branch `docs/master-os-muse-execution-upgrade`:

- `05-business-domains/WORKFLOW-REGISTRY.md`: canonical index of 36 spa workflows (WF-001…WF-036), shared invariants and failure/recovery minimum.
- `04-experience-design/THREE-LAYER-EXPERIENCE-ARCHITECTURE.md`: role matrix, journeys, screen acceptance contract and usability targets.
- `03-architecture/THREE-LAYER-NAVIGATION-AND-INFORMATION-ARCHITECTURE.md`: module ownership, navigation, cross-layer data paths and route families.
- `09-quality-assurance/22-DOMAIN-REQUIREMENTS-TRACEABILITY-MASTER.md`: D01–D22 requirement ID ranges and acceptance-test baseline.
- `09-quality-assurance/BENCHMARK-TO-TEST-TRACEABILITY.md`: 22 proposed benchmark IDs with methods, gates and evidence rules.
- `11-team/SPA-OS-DELIVERY-SQUAD-AND-WORKSTREAMS.md`: specialist capability roles, workstreams, parallelization dependencies and Devil's Advocate model.
- README and MUSE-START-HERE now index these artifacts and require reconciliation before broad Muse execution.

### What is closed vs still open

| Area | Current status |
|---|---|
| Three-layer product model and module ownership | Designed and indexed; validate against existing screen specs and actual UI |
| Workflow registry | Canonical 36-workflow index created; per-workflow detailed state diagrams/API/event/test mappings still need expansion |
| Requirements traceability | D01–D22 master ranges created; atomic source-requirement import and row-level code/API/entity/screen/test evidence still pending |
| Benchmark traceability | Proposed benchmark-to-test mapping created; CI wiring and actual measurements not run |
| Experience architecture | Role/journey/screen acceptance contract created; high-fidelity screen designs and usability tests still pending |
| Delivery teams | Capability-based squad and workstream model created; not evidence of hired staff or human sign-offs |
| Asset provenance | Approved asset decisions documented; exact binaries, hashes and repo ingestion must be verified by Muse |
| Business discovery | Owner inputs still required; never fabricate |
| Runtime implementation | Backend/database/auth/workflows/integrations still not evidenced |

### Corrected next actions
1. Reconcile new requirement IDs and screen IDs against existing canonical docs; produce explicit mapping rather than duplicate or renumber.
2. Expand each critical workflow (booking, payment/refund, customer consent, stock, outbound messaging, AI actions) into detailed state diagrams and executable tests first.
3. Link every benchmark to actual CI/load/accessibility/security/recovery test implementation and attach results.
4. Complete high-fidelity screen set and moderated role-based usability sessions.
5. Complete owner discovery and asset ingestion with provenance.
6. Only then widen Muse implementation scope beyond bounded vertical slices.

The new documents improve specification structure and handoff readiness. They do not make the repository production-ready or justify unrestricted autonomous implementation.


## 10. Business-model and execution validation update — 2026-12-18

Added:
- `01-product-blueprint/BUSINESS-MODEL-VALIDATION-AND-MVP-BOUNDARY.md`: explicitly protects the single-business spa/salon model, maps Operations/Growth/Intelligence, sets MVP-0…MVP-3 and defers multi-tenant, marketplace, medspa/clinical, complex payroll and autonomous actions.
- `13-final-audit/MUSE-EXECUTION-QUEUE-AND-ACCEPTANCE.md`: MQ-01…MQ-08 bounded work queue, dependencies, specialist skills, parallel-safe vs serialized tasks and acceptance evidence.
- `03-architecture/TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md`, `05-business-domains/CRITICAL-WORKFLOW-STATE-MACHINES.md`, owner discovery and asset ingestion runbooks were added in the same upgrade.

Vendor feature-page review (Fresha, Zenoti) was used only to validate common spa software capability categories (scheduling/resources, CRM, POS/payments, staff, inventory, communications, retention/reporting). Vendor claims are not independent quality ratings. The Black Scissor MVP remains deliberately narrower and single-business.

### Remaining honest status
- Requirements ID reconciliation and screen ID crosswalk: not yet performed against every source file.
- High-fidelity screen prototypes and real user usability sessions: not performed.
- B3/photo binary ingestion: not verified.
- Technical spike, backend, database, auth, queue, tests, security/performance/accessibility/restore execution: not performed.
- Owner configuration and CA/legal decisions: pending.

The documentation and research handoff is stronger; the application remains not production-ready.


## 11. Asset and identifier verification delta — 2026-12-18
- Inspected Library binary `Black Scissor Spa Brand Identity Board.png` (1536×1024; SHA-256 `d0e595583afb28dd33d7a1e03c6855c54210aed47b514e8930660bb8a947bc90`). Exact B3 logo composition is visible within the composite; standalone transparent logo export remains unlocated.
- Inspected standalone `Luxurious Warmly Lit Spa Retreat.png` (1672×941; SHA-256 `9b7783e070fe718256f276ed4cb5e7bf202073be21cae8b81a95bfe75dcb8f4c`). This is the accepted wide desktop hero candidate. Both are Library sources, not yet Git binary assets.
- Added `09-quality-assurance/CANONICAL-ID-CROSSWALK.md`; it maps D01–D22 to S01–S22 and new WF IDs to existing Core Workflow A–F. The existing S01–S22 screen IDs remain canonical; the earlier reserved SCR namespace is superseded.
- Requirement-level source import and API/entity/test crosswalk remain pending. The current `BS-Dxx-nnn` ranges are reserved only; they are not evidence of complete atomic traceability.


## 12. Atomic requirement and UX validation update — 2026-12-18
- Added `09-quality-assurance/ATOMIC-BUSINESS-REQUIREMENTS-REGISTER.md`: first stable allocation of four requirements per D01–D22 plus six cross-domain invariants, each with acceptance criteria and initial test IDs.
- Added `09-quality-assurance/CANONICAL-ID-CROSSWALK.md`: explicit D01–D22 ↔ S01–S22 ↔ WF registry mapping; existing S01–S22 remain canonical.
- Added `04-experience-design/UX-RESEARCH-AND-USABILITY-TEST-PLAN.md`: real role-based research protocol, critical tasks, metrics and accessibility matrix.
- Requirement coverage is improved but not exhaustive: MQ-01 must still import all remaining atomic MUST/SHALL clauses from specialist docs and map actual API/entity/test IDs. User sessions have not been conducted.
