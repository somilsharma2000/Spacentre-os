# Black Scissor Spa OS

**Project codename:** Spacentre OS  
**Business:** Black Scissor Spa  
**Repository:** https://github.com/somilsharma2000/Spacentre-os  
**Status:** Planning/specification plus initial frontend preview shell; not build-complete or production-ready.

A single-business, spa-specific Business Operating System intended to connect customer acquisition, enquiries, bookings, front desk, service delivery, customer relationships, payments, finance, inventory, workforce, reputation, marketing and controlled AI assistance.

## Non-negotiable truth
This repository is the source of truth for product decisions and engineering evidence. A documented design is not an implementation. A code change is not tested. A passing test is not production verification. No feature may be marked live without evidence.

## Start here
1. [Muse build architecture and phase playbook](13-final-audit/MUSE-BUILD-ARCHITECTURE-AND-PHASE-PLAYBOOK.md) — binding implementation direction for Muse.
2. [Production completion master register](13-final-audit/PRODUCTION-COMPLETION-MASTER-REGISTER.md) — actual gaps and release evidence gates.
3. [Muse start here](MUSE-START-HERE.md) — agent entry point.
1. [Project constitution](00-governance/PROJECT-CONSTITUTION.md)
2. [Master product blueprint](01-product-blueprint/MASTER-PRODUCT-BLUEPRINT.md)
3. [Decision register](00-governance/DECISION-REGISTER.md)
4. [Research register](02-research/RESEARCH-REGISTER.md)
5. [Architecture baseline](03-architecture/ARCHITECTURE-BASELINE.md)
6. [Roadmap](10-roadmap/PHASE-ROADMAP.md)
7. [Risk register](00-governance/RISK-REGISTER.md)
8. [Release gates](09-quality-assurance/RELEASE-GATES.md)
9. [Backend engineering specification](03-architecture/BACKEND-ENGINEERING-SPECIFICATION.md)
10. [Data model and API contracts](03-architecture/DATA-MODEL-AND-API-CONTRACTS.md)
11. [Domain completeness matrix](05-business-domains/DOMAIN-COMPLETENESS-MATRIX.md)
12. [Automation and reminder engine](05-business-domains/AUTOMATION-AND-REMINDER-ENGINE.md)
13. [SEO and digital growth specification](04-experience-design/SEO-AND-DIGITAL-GROWTH-SPECIFICATION.md)
14. [Production readiness and DevOps](12-operations/PRODUCTION-READINESS-AND-DEVOPS.md)
15. [Requirements traceability and test matrix](09-quality-assurance/REQUIREMENTS-TRACEABILITY-AND-TEST-MATRIX.md)
16. [Technical research addendum](02-research/RESEARCH-ADDENDUM-2026-12-18.md)

## Current project state
- Authoritative production gap and release evidence register: [Production Completion Master Register](13-final-audit/PRODUCTION-COMPLETION-MASTER-REGISTER.md). This is the current implementation truth; read it before treating any capability as complete.
- Product scope and operating principles: documented baseline.
- External research: initial source-backed baseline; several account-, location- and provider-specific checks remain open.
- Business discovery: incomplete. Services, prices, duration, rooms, staff, policies and hours must be confirmed by the owner.
- Architecture: proposed; executable backend architecture and runtime verification remain pending.
- Application code: only an initial Next.js admin preview shell exists. Latest audited branch head has no verified CI run/status; the current CI is install/typecheck/build only. No lockfile, automated test suite, backend, database, authentication or real business workflows are implemented.
- Integrations: not connected.
- Production readiness: **NOT READY**.

## Repository map
- `00-governance/` project rules, decisions, risks and evidence standards
- `01-product-blueprint/` product vision, journeys, domains and requirements
- `02-research/` market, competitors, benchmarks, pricing and source register
- `03-architecture/` system design, data, APIs, events and booking integrity
- `04-experience-design/` navigation, roles, UX and accessibility
- `05-business-domains/` operational domain specifications
- `06-ai-copilot/` AI architecture, personas, tools, autonomy and evaluations
- `07-integrations/` integration capability and adapter contracts
- `08-security-compliance/` privacy, security and India compliance
- `09-quality-assurance/` test strategy, acceptance and release gates
- `10-roadmap/` phases, dependencies and delivery status
- `11-team/` engineering role charters and review responsibilities
- `12-operations/` deployment, observability, backup and incident response
- `13-final-audit/` independent audit records and handover checklist

## How to contribute
Read the constitution before changing scope or architecture. Every material change must update the relevant specification, decision log, risk register and tests. Use pull requests for implementation; require independent review for security, finance, booking integrity and AI actions.

## Important
Repository visibility: PUBLIC by explicit owner decision (2026-12-18). Do not change visibility without a separate explicit owner instruction. Treat all product and commercial specifications as exposed. Keep credentials, tokens, personal data, customer records, exports and production logs out of Git. Use GitHub Secrets / a secrets manager for credentials and synthetic data for tests.

## Product improvement and navigation rules

- Product enhancements are integrated into the existing domain map; no disconnected mini-products or duplicate data stores.
- The five-value review (time saved, tool/subscription consolidation, ease of use, business impact, feasibility/trust) is mandatory for new feature proposals.
- Automation is embedded contextually in Booking, CRM, Growth, Inventory, Operations and Finance; shared execution controls remain centralized behind authorized administration.
- Social Media Studio belongs in Growth. Owner Daily Briefing belongs in Command Center. Customer self-service belongs in Website/Customer Experience.
- Integrations Hub is under Administration > Settings for Super Admin; real account connections are deferred until the final integration phase.
- See the Master Product Blueprint, Domain Completeness Matrix, UX & Navigation, Automation Engine, AI Copilot Charter, Integration Strategy and Phase Roadmap for the integrated specifications.
- [Brand identity and visual design system](04-experience-design/BRAND-AND-DESIGN-SYSTEM.md)
- [Creative, brand applications and UI visual system](04-experience-design/CREATIVE-AND-UI-VISUAL-SYSTEM.md)
- [Master Brand DNA and AI prompt system](04-experience-design/MASTER-BRAND-DNA-AND-AI-PROMPTS.md)
- [Engineering ecosystem, team skills and quality plan](13-final-audit/ENGINEERING-ECOSYSTEM-AND-QUALITY-PLAN.md)
- [Master agent execution directive](13-final-audit/MASTER-AGENT-EXECUTION-DIRECTIVE.md)
- [Lead-to-customer lifecycle, calls and follow-ups](05-business-domains/LEAD-TO-CUSTOMER-LIFECYCLE.md)
- [Website analytics and conversion intelligence](04-experience-design/WEBSITE-ANALYTICS-AND-CONVERSION-INTELLIGENCE.md)
- [AI brain governance and verification framework](06-ai-copilot/AI-BRAIN-GOVERNANCE-AND-VERIFICATION.md)
- [Persona-based acceptance model](13-final-audit/PERSONA-BASED-ACCEPTANCE-MODEL.md)
- [Local market research — Vidhyadhar Nagar](02-research/LOCAL-MARKET-AND-COMPETITOR-RESEARCH-VIDYADHAR-NAGAR.md)
- [Implementation status](IMPLEMENTATION-STATUS.md)


## Final pre-agent readiness documents
- [Final pre-Muse readiness gates](13-final-audit/FINAL-PRE-MUSE-GATES.md)
- [Staffing plan and engineering benchmarks](13-final-audit/STAFFING-PLAN-AND-ENGINEERING-BENCHMARKS.md)
- [AI intelligence and evaluation specification](06-ai-copilot/AI-INTELLIGENCE-AND-EVALUATION-SPECIFICATION.md)
- [Research register](02-research/RESEARCH-REGISTER.md)
- [Latest repository audit](13-final-audit/REPOSITORY-AUDIT-2026-12-18.md)

Current evidence: GitHub Actions runs 23, 24 and 25 passed install, typecheck and build. This is not production readiness. See implementation status for exact scope.


## Canonical complete product specifications
- [Complete 22-domain business decomposition](05-business-domains/COMPLETE-DOMAIN-DECOMPOSITION.md)
- [Admin panel screen-by-screen specification](04-experience-design/ADMIN-PANEL-SCREEN-SPECIFICATION.md)
- [Brand asset manifest and original visual recovery register](04-experience-design/BRAND-ASSET-MANIFEST.md)

The approved BS monogram direction is preserved. The original generated logo/dashboard/brand-board binaries were not present in the audited Git tree; recover the exact conversation attachments before claiming those assets are committed. These documents are design specifications, not proof that the screens or backend have been implemented.


## Agency-grade delivery and complete website/integration specifications
- [Agency-grade delivery blueprint and master production checklist](13-final-audit/AGENCY-GRADE-DELIVERY-BLUEPRINT.md)
- [Public website, booking experience and two-way OS sync](04-experience-design/PUBLIC-WEBSITE-AND-TWO-WAY-SYNC-SPECIFICATION.md)
- [Admin Integrations Hub and two-way provider sync](07-integrations/INTEGRATION-HUB-AND-TWO-WAY-SYNC-SPECIFICATION.md)
- [Frontend engineering specification](03-architecture/FRONTEND-ENGINEERING-SPECIFICATION.md)
- [Complete domain decomposition](05-business-domains/COMPLETE-DOMAIN-DECOMPOSITION.md)
- [Admin panel screen specification](04-experience-design/ADMIN-PANEL-SCREEN-SPECIFICATION.md)
- [Brand asset manifest](04-experience-design/BRAND-ASSET-MANIFEST.md)

The website and admin must use one authoritative Spa OS backend; two-way sync must be explicit, field-owned, idempotent, reconciled and permission/consent-safe. All providers are configured under Administration → Settings → Integrations. Specifications do not imply implementation or live connection.


### Draft logo artwork (not final approval)
- [Primary BS logo SVG draft](public/brand/drafts/black-scissor-spa-primary-draft.svg)
- [BS favicon SVG draft](public/brand/drafts/black-scissor-spa-favicon-draft.svg)
These are editable vector draft reconstructions based on the approved written direction. They are not the recovered original image or final approved logo masters. See the Brand Asset Manifest for QA and approval gates.

## Brand & creative production — current owner decisions
- Selected logo: **Concept B / B3**. Owner accepts the generated B3 artwork and generated variations in the shared brand boards. No external recovery blocker; see 04-experience-design/BRAND-ASSET-MANIFEST.md.
- Brand Visual Board V1.0 direction accepted; production checks remain open. See 04-experience-design/BRAND-VISUAL-BOARD-AUDIT-AND-APPROVAL.md.
- Website creative production brief: 04-experience-design/WEBSITE-CREATIVE-ASSET-PRODUCTION-BRIEF.md.
- Use the accepted generated spa photography and B3 artwork. Do not regenerate accepted assets; if cropping a composite board, label the crop as raster.

## Latest owner decisions — 2026-12-18
- B3 (Concept B, variation B3) and generated logo/photo assets are accepted; no external original-source recovery required.
- Muse's binding instructions: 13-final-audit/MUSE-EXECUTION-PACK.md.
- Asset inventory and ingestion: 04-experience-design/ASSET-CATALOGUE-AND-PROVENANCE.md.
- Homepage and public/admin route requirements: 04-experience-design/WEBSITE-CREATIVE-ASSET-PRODUCTION-BRIEF.md.
- The current root app is an admin preview shell; the public marketing website is not implemented. Move admin to /admin and build public /.

## Start here for Muse
1. Read [MUSE-START-HERE.md](./MUSE-START-HERE.md) before every implementation task.
2. Use [Final Visual Design Lock](./04-experience-design/FINAL-VISUAL-DESIGN-LOCK.md) as the authority for B3, palette, typography, photography and homepage design.
3. Use [Muse Execution Pack](./13-final-audit/MUSE-EXECUTION-PACK.md) for implementation sequence, guardrails and test/report rules.
4. Use [Asset Catalogue](./04-experience-design/ASSET-CATALOGUE-AND-PROVENANCE.md) for accepted visual inventory and provenance.

**Owner's latest direction:** do not require a separate ZIP or repeated prompt. Keep the repository self-describing. B3 and the generated spa photography are approved; no replacement generation. The current public website is not yet implemented.


## Master OS upgrade and Muse execution controls
- [Master OS upgrade and implementation plan](13-final-audit/MASTER-OS-UPGRADE-AND-IMPLEMENTATION-PLAN.md)
- [Domain intelligence and automation matrix](05-business-domains/DOMAIN-INTELLIGENCE-AUTOMATION-MATRIX.md)
- [Muse quality and creative direction handbook](13-final-audit/MUSE-QUALITY-AND-CREATIVE-DIRECTION-HANDBOOK.md)
- [Muse task card template](13-final-audit/MUSE-TASK-CARD-TEMPLATE.md)
- [Upgrade change log](13-final-audit/UPGRADE-CHANGELOG-2026-12-18.md)

Use branch `docs/master-os-muse-execution-upgrade` as the current documentation-upgrade handoff. It is based on `docs/autonomous-delivery-operating-model`; PR #1 remains unmerged and must not be merged without owner authorization. Documentation upgrade only; no claim of runtime feature implementation.

- [Three-layer completeness and gap audit](13-final-audit/THREE-LAYER-COMPLETENESS-AND-GAP-AUDIT.md)


## Canonical architecture and traceability — added 2026-12-18
- [Canonical workflow registry (WF-001…WF-036)](05-business-domains/WORKFLOW-REGISTRY.md)
- [Three-layer experience architecture and role journeys](04-experience-design/THREE-LAYER-EXPERIENCE-ARCHITECTURE.md)
- [Three-layer navigation and domain ownership map](03-architecture/THREE-LAYER-NAVIGATION-AND-INFORMATION-ARCHITECTURE.md)
- [22-domain requirements traceability master](09-quality-assurance/22-DOMAIN-REQUIREMENTS-TRACEABILITY-MASTER.md)
- [Benchmark-to-test traceability](09-quality-assurance/BENCHMARK-TO-TEST-TRACEABILITY.md)

These are Black Scissor Spa-specific architecture/specification artifacts. WF IDs and requirement ID ranges are planning baselines, not implemented workflows. Reconcile screen IDs and requirement IDs against existing canonical specs before coding. Runtime implementation and verification remain separate gates.

- [Delivery squad, specialist roles, parallel workstreams and Devil's Advocate review](11-team/SPA-OS-DELIVERY-SQUAD-AND-WORKSTREAMS.md)



## Technology, workflow, discovery and asset authorities — 2026-12-18
- `03-architecture/TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md`: recommended modular-monolith architecture, dependency shortlist, no-go technologies, adoption gate and research links. These are recommendations, not installed dependencies or final provider approvals.
- `05-business-domains/CRITICAL-WORKFLOW-STATE-MACHINES.md`: detailed state and failure rules for booking, payments, identity/consent, inventory, communications, AI actions and service delivery.
- `00-governance/OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md`: 24 owner/professional discovery decisions; unknown real-business facts must remain draft/unconfigured.
- `04-experience-design/ASSET-INGESTION-AND-PROVENANCE-RUNBOOK.md`: exact B3/photo asset ingestion, hashing, derivatives and approval evidence; no redraw or regeneration.


## Business model and final execution control
- [Business Model Validation & MVP Boundary](01-product-blueprint/BUSINESS-MODEL-VALIDATION-AND-MVP-BOUNDARY.md)
- [Technology Stack & Library Decisions](03-architecture/TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md)
- [Critical Workflow State Machines](05-business-domains/CRITICAL-WORKFLOW-STATE-MACHINES.md)
- [Owner Discovery & Configuration Register](00-governance/OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md)
- [Approved Asset Ingestion Runbook](04-experience-design/ASSET-INGESTION-AND-PROVENANCE-RUNBOOK.md)
- [Muse Execution Queue & Acceptance Gates](13-final-audit/MUSE-EXECUTION-QUEUE-AND-ACCEPTANCE.md)

The MVP is spa-first and single-business. Do not implement multi-tenant SaaS, marketplace, medical/medspa, enterprise payroll or autonomous financial actions without separate owner decisions.

- [Canonical ID Crosswalk (D01–D22, S01–S22, WF registry)](09-quality-assurance/CANONICAL-ID-CROSSWALK.md)

- [Atomic Business Requirements Register (D01–D22 + cross-domain)](09-quality-assurance/ATOMIC-BUSINESS-REQUIREMENTS-REGISTER.md)
- [UX Research & Usability Validation Plan](04-experience-design/UX-RESEARCH-AND-USABILITY-TEST-PLAN.md)


## Latest scope and repository reconciliation
- [Repository reconciliation, massage-spa scope correction, merge decision and owner activation gates](13-final-audit/REPOSITORY-RECONCILIATION-AND-OWNER-DECISIONS-2026-12-18.md)
- [Website and complete product acceptance contract](13-final-audit/MUSE-WEBSITE-AND-PRODUCT-COMPLETION-CONTRACT.md)

**Binding Phase-1 scope:** massage spa only. Older salon, hair care, nails, makeup and general beauty references are superseded. This repository is the single source of truth, not one monolithic document. Do not merge PR #1; see the reconciliation record for current branch facts and merge gate.
