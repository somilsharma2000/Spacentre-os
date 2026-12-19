# MUSE START HERE — BLACK SCISSOR SPA OS

**This is the first file Muse must read on every task.** It is the short entry point into the repository's full specification. Do not ask the owner to supply a separate ZIP, prompt or repeated brand explanation.

## Authority order
1. Owner's latest explicit instruction in the conversation.
2. `13-final-audit/MUSE-BUILD-ARCHITECTURE-AND-PHASE-PLAYBOOK.md` — how to architect, design, build, test and release the entire product.
3. `00-governance/PROJECT-CONSTITUTION.md` and `00-governance/DECISION-REGISTER.md`.
4. `04-experience-design/FINAL-VISUAL-DESIGN-LOCK.md` for brand, logo, palette, fonts, photography and website art direction.
5. `13-final-audit/MUSE-EXECUTION-PACK.md` for current handoff and guardrails.
6. Domain/architecture specifications for the exact feature being implemented.
7. Older documents and mockups only where they do not conflict with the above.

If two repository documents disagree, do not guess. The latest dated owner decision wins; update the decision register and both affected documents in the same change.

## Locked owner decisions
- Product: dedicated single-business operating system for Black Scissor Spa. Do not build multi-tenant SaaS.
- Brand: Concept B / B3 is final. Generated B3 logo and accepted variations are approved. No redesign, no new logo generation, no C3, no scissors clip-art, no generic lotus logo.
- Visuals: owner-generated spa photography is accepted. Reuse it; no duplicate generation. Generated scenes are illustrative, not actual premises/staff/products.
- Canonical palette: Onyx Black #0B0B0B; Champagne Bronze #B8995B; Warm Beige #E9D8C6; Ivory #F9F6F2. Bronze #B9895B in older references is superseded.
- Typography: Playfair Display (marketing headings), Montserrat (public UI/subheadings), Inter (admin/body).
- Website: public website owns `/`; admin preview moves to `/admin`. Existing `app/page.tsx` is admin preview shell, not public website.
- Repository is the single source of truth. Do not ask owner to provide a separate ZIP as the standard workflow.
- Do not merge PR #1, deploy, buy services, connect live providers, publish listings or change production data without owner approval.

## Read these before coding
- `13-final-audit/PRODUCTION-COMPLETION-MASTER-REGISTER.md` — current actual gaps and release gates.
- `13-final-audit/MUSE-BUILD-ARCHITECTURE-AND-PHASE-PLAYBOOK.md` — complete implementation architecture, module contracts, phases, resource skills, mistakes and definition of done.
- `README.md`
- `00-governance/PROJECT-CONSTITUTION.md`
- `00-governance/DECISION-REGISTER.md`
- `00-governance/RISK-REGISTER.md`
- `01-product-blueprint/MASTER-PRODUCT-BLUEPRINT.md`
- `03-architecture/ARCHITECTURE-BASELINE.md`
- `03-architecture/FRONTEND-ENGINEERING-SPECIFICATION.md`
- `03-architecture/BACKEND-ENGINEERING-SPECIFICATION.md`
- `03-architecture/DATA-MODEL-AND-API-CONTRACTS.md`
- `04-experience-design/FINAL-VISUAL-DESIGN-LOCK.md`
- `04-experience-design/WEBSITE-CREATIVE-ASSET-PRODUCTION-BRIEF.md`
- `04-experience-design/ADMIN-PANEL-SCREEN-SPECIFICATION.md`
- `04-experience-design/ASSET-CATALOGUE-AND-PROVENANCE.md`
- `05-business-domains/COMPLETE-DOMAIN-DECOMPOSITION.md`
- `06-ai-copilot/AI-COPILOT-CHARTER.md`
- `08-security-compliance/SECURITY-PRIVACY-BASELINE.md`
- `09-quality-assurance/` and `10-roadmap/PHASE-ROADMAP.md`
- `13-final-audit/MUSE-EXECUTION-PACK.md`
- `IMPLEMENTATION-STATUS.md`

## First implementation queue — execute in order
0. Read the Production Completion Master Register and Muse Build Architecture & Phase Playbook. Treat them as the implementation map; do not create another planning-only document. Start Phase 0 then Phase 1 of the playbook and continue dependency-safe implementation.
1. Audit current branch, status, package manager, route tree, app code, tests and CI. Do not overwrite uncommitted owner work.
2. Reconcile stale logo-recovery/C3/palette instructions and update decision/status docs.
3. Ingest the already accepted B3/logo/photo source files available in the project asset context. Do not request a general ZIP. If the environment cannot access one specific binary, report its exact name and keep working on other tasks. Do not generate a replacement.
4. Create asset manifest with dimensions, checksums, provenance, crop rectangles and illustrative-vs-real labels.
5. Move admin preview from `app/page.tsx` to `app/admin/page.tsx`, preserving no-live-data safeguards and clearly labelling preview/no-auth.
6. Build the public marketing website at `/` using the final visual design lock. Do not pretend booking is live; enquiry is allowed only when the form actually submits safely.
7. Build Services, About, Gallery, Contact, Book/Enquiry, Privacy and Terms pages using approved/verified content only.
8. Implement the OS foundation (auth, roles, audit, DB, services, staff/resources, CRM, booking integrity, front desk, POS/finance, inventory) in dependency order from roadmap.
9. Add AI Copilot only after permissions, data contracts, audit and approval controls exist.
10. Integrations last, with owner approval and live health-check evidence.

## Do not do these things
- Do not generate new logo, spa photos or website hero if accepted source assets already exist.
- Do not ask the owner to re-explain B3, colours, fonts, address source or website structure.
- Do not use draft SVG logo reconstructions as approved.
- Do not publish synthetic board values: sample phone/email/domain/social, QR, 4.7/128 reviews, 24 bookings, ₹56,800 revenue, 87% utilization, 30% OFF, sample membership perks or sample names.
- Do not publish phone candidates until verified. Do not invent opening hours, prices, service durations, policies, staff credentials, reviews or live availability.
- Do not treat generated interiors as real premises or generated people as real staff/customers.
- Do not add dead buttons, fake success messages, mock integrations labelled Connected, fake KPIs, or non-persistent forms.
- Do not place secrets or customer PII in this public repository.
- Do not change architecture/framework or add dependencies without a recorded rationale and lockfile updates.
- Do not weaken tests to get a green CI run.

## Required completion report
For each phase, report exact files changed, assets ingested (path, dimensions, SHA-256), routes/features implemented, commands run and results, screenshots/preview URL only if verified, unresolved blockers, risks, commit SHA and PR URL. Use status words precisely: Planned, Designed, Implemented, Tested, Verified, Released, Monitored. A document or mockup is not an implementation.


## Master OS upgrade controls — added 2026-12-18

- `13-final-audit/THREE-LAYER-COMPLETENESS-AND-GAP-AUDIT.md` — explicit Operations/Growth/Intelligence architecture, cross-cutting quality plane, benchmark status, experience/workflow gaps and release readiness. Read before broad planning or claiming completeness.

Before assigning a broad task, Muse must read:
- `13-final-audit/MASTER-OS-UPGRADE-AND-IMPLEMENTATION-PLAN.md` — phase strategy, preservation protocol, shared platform capabilities, dependency gates and Definition of Done.
- `05-business-domains/DOMAIN-INTELLIGENCE-AUTOMATION-MATRIX.md` — domain-by-domain automation/AI opportunities, safety checklist and event catalogue.
- `13-final-audit/MUSE-QUALITY-AND-CREATIVE-DIRECTION-HANDBOOK.md` — anti-generic creative rules, specialist skill expectations, engineering guardrails, evidence reporting and stop conditions.
- `13-final-audit/MUSE-TASK-CARD-TEMPLATE.md` — use for every bounded implementation task.

**Execution strategy:** First make Black Scissor Spa work as one real single-business OS. Do not build multi-tenant SaaS now. Prove and stabilize the real workflows before extracting a reusable framework. The owner is the final product/creative approver. Do not merge PR #1, deploy, change public visibility, purchase, connect providers or publish externally without explicit owner authorization.

**Logo correction:** The most recent malformed generated logo attempt is rejected and must not replace the owner-approved B3 master. Do not generate or redraw a logo. Reuse the exact approved B3 source/variation only; if its binary is inaccessible, report the exact missing file and continue non-logo tasks.


## Mandatory architecture/traceability artifacts — added 2026-12-18
Before broad execution, read and reconcile:
- `05-business-domains/WORKFLOW-REGISTRY.md` — canonical spa workflows WF-001…WF-036, state/failure/idempotency rules.
- `04-experience-design/THREE-LAYER-EXPERIENCE-ARCHITECTURE.md` — Operations/Growth/Intelligence journeys, roles and screen acceptance contract.
- `03-architecture/THREE-LAYER-NAVIGATION-AND-INFORMATION-ARCHITECTURE.md` — module ownership, navigation and cross-layer data paths.
- `09-quality-assurance/22-DOMAIN-REQUIREMENTS-TRACEABILITY-MASTER.md` — D01–D22 requirements and cross-domain invariants.
- `09-quality-assurance/BENCHMARK-TO-TEST-TRACEABILITY.md` — proposed thresholds mapped to reproducible tests and release gates.

Do not treat planning IDs as existing production contracts. First reconcile with current domain specs, screen IDs, API/data contracts and test matrix; document explicit mappings/conflicts. Expand reserved requirement ranges into atomic requirements. Never claim a benchmark passed without run evidence. Use Devil's Advocate review for booking integrity, payments/finance, privacy/security, inventory and AI tool actions. Keep the three product layers distinct from roadmap phases 0–11 and execution phases A–M.

## Team and workstream execution
Read `11-team/SPA-OS-DELIVERY-SQUAD-AND-WORKSTREAMS.md` before creating broad task plans. It defines capability-based team roles, parallel-safe work, serialized dependencies, human approval boundaries and mandatory Devil's Advocate review. Do not claim these roles are hired; identify human review dependencies explicitly.



## Technology, workflow, discovery and asset authorities — 2026-12-18
- `03-architecture/TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md`: recommended modular-monolith architecture, dependency shortlist, no-go technologies, adoption gate and research links. These are recommendations, not installed dependencies or final provider approvals.
- `05-business-domains/CRITICAL-WORKFLOW-STATE-MACHINES.md`: detailed state and failure rules for booking, payments, identity/consent, inventory, communications, AI actions and service delivery.
- `00-governance/OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md`: 24 owner/professional discovery decisions; unknown real-business facts must remain draft/unconfigured.
- `04-experience-design/ASSET-INGESTION-AND-PROVENANCE-RUNBOOK.md`: exact B3/photo asset ingestion, hashing, derivatives and approval evidence; no redraw or regeneration.


## Current working branch — owner-approved documentation handoff
**Use:** `docs/master-os-muse-execution-upgrade` as the latest documentation handoff branch for this task. It is based on the approved documentation line and is 0 commits behind main at last comparison. Do not switch to the older `docs/autonomous-delivery-operating-model` branch for new work without reconciling commits first. Do not merge or push to main without owner approval.


## Business model and final execution control
- [Business Model Validation & MVP Boundary](01-product-blueprint/BUSINESS-MODEL-VALIDATION-AND-MVP-BOUNDARY.md)
- [Technology Stack & Library Decisions](03-architecture/TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md)
- [Critical Workflow State Machines](05-business-domains/CRITICAL-WORKFLOW-STATE-MACHINES.md)
- [Owner Discovery & Configuration Register](00-governance/OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md)
- [Approved Asset Ingestion Runbook](04-experience-design/ASSET-INGESTION-AND-PROVENANCE-RUNBOOK.md)
- [Muse Execution Queue & Acceptance Gates](13-final-audit/MUSE-EXECUTION-QUEUE-AND-ACCEPTANCE.md)

The MVP is spa-first and single-business. Do not implement multi-tenant SaaS, marketplace, medical/medspa, enterprise payroll or autonomous financial actions without separate owner decisions.


## Required execution queue
Use `13-final-audit/MUSE-EXECUTION-QUEUE-AND-ACCEPTANCE.md` as the bounded task queue. Start with MQ-01 reconciliation, MQ-02 owner discovery preparation, MQ-03 asset search, MQ-04 experience validation and MQ-05 technical spike in parallel only where safe. MQ-07 core vertical slice is blocked until the relevant owner decisions, architecture contracts and tests are ready. Do not jump directly to AI or external integrations.


## Canonical ID rule
Read `09-quality-assurance/CANONICAL-ID-CROSSWALK.md`. Existing domain IDs D01–D22 and admin screen IDs S01–S22 remain authoritative. Existing Core Workflow sections A–F remain in place. New WF and BS-D requirement IDs are indexing baselines only until reconciled. Do not invent a second screen namespace.


## Atomic requirements and UX validation
- Read `09-quality-assurance/ATOMIC-BUSINESS-REQUIREMENTS-REGISTER.md` for the first stable BS-D01…BS-D22 requirement allocation and BS-X invariants. Extend by source reconciliation; never renumber IDs.
- Read `04-experience-design/UX-RESEARCH-AND-USABILITY-TEST-PLAN.md` before finalizing screens. The protocol is ready; real owner/staff/customer sessions remain to be conducted.


## Website and whole-product completion contract — 2026-12-18
Before website or end-to-end product implementation, read `13-final-audit/MUSE-WEBSITE-AND-PRODUCT-COMPLETION-CONTRACT.md`. It defines the public route map, homepage acceptance, website-to-OS data contracts, complete OS scope, business-fact activation gate, engineering quality and evidence required before any 100% claim. This contract does not claim implementation; it prevents mockups and placeholders being marked complete.


## Latest reconciliation and scope correction — 2026-12-18
Read `13-final-audit/REPOSITORY-RECONCILIATION-AND-OWNER-DECISIONS-2026-12-18.md` before further execution. Binding Phase-1 scope is massage spa only; salon/hair/nails/makeup/general beauty references are superseded. Repository stays public by owner decision, but exact street address and phone numbers are omitted from current tracked docs pending verification/publication approval. One repo is the source of truth; do not create one giant duplicate master document. Do not merge PR #1; it is the older branch. Current handoff branch is `docs/master-os-muse-execution-upgrade`.


## Owner-operated Admin Control Plane — added 2026-12-18

Read `13-final-audit/ADMIN-CONTROL-PLANE-PERMISSIONS-INTEGRATIONS-AND-API-MANAGEMENT.md` before implementing settings, RBAC, provider integrations, API credentials, webhooks, automation controls or AI settings. The binding intent is that normal business and provider configuration is manageable from authenticated Admin; infrastructure/root secrets remain protected outside ordinary UI. Implement server-side least-privilege authorization, audit, approval, secret isolation, provider-neutral adapters, health verification and the acceptance tests in that specification. Never show a provider as connected merely because credentials were entered.


## Business intelligence and growth intelligence — added 2026-12-18

Read `06-ai-copilot/BUSINESS-INTELLIGENCE-GROWTH-AND-CONTINUOUS-IMPROVEMENT-BLUEPRINT.md` with the existing AI Copilot Charter and AI Intelligence & Evaluation Specification. It defines the Owner Command Centre, domain-specific intelligence, governed metric catalogue, evidence-backed recommendations, experiments, AI skills, Admin controls and release-blocking evaluations. Treat all recommendations as design until mapped to atomic requirements, data/API/screen/permission contracts and executable tests. Keep Phase 1 strictly massage-spa scope; do not introduce facial/salon/medical/medspa capabilities.


## Production readiness audit — added 2026-12-19

Read `13-final-audit/PRODUCTION-READINESS-VERDICT-AND-REMAINING-GATES.md` before describing the repository as build-ready or production-ready. It records a fresh recursive tree audit, CI evidence and explicit remaining P0 contracts/release gates. Current verdict: NOT PRODUCTION READY; build readiness is PARTIAL. Do not override this verdict without new implementation and verification evidence.


## Mandatory missing-information acquisition and autonomous execution — 2026-12-19

**Read this before every work cycle:** [Muse Missing-Information Acquisition & Autonomous Execution Protocol](13-final-audit/MUSE-MISSING-INFORMATION-ACQUISITION-AND-AUTONOMOUS-EXECUTION-PROTOCOL.md).

This is binding. Muse must classify every gap as repository evidence, official research, technical investigation, approved asset, owner decision, professional approval, provider authorization or external operational evidence. Muse must acquire and verify the first four categories autonomously wherever possible; prepare the latter categories for the correct human authority.

Do not ask the owner to decide technical architecture or repeat facts already recorded. Search the live repo, docs, history and authorized assets first; research primary sources; run reproducible technical spikes; record ADRs; implement and test safe work. Ask the owner only for real business decisions, account authorization, spending, public claims, production changes and launch approval. Ask CA/legal/qualified specialists only for their professional sign-off.

The protocol contains the initial GAP-001…GAP-025 acquisition ledger. Reconcile and expand it from the live repository; link every gap to a bounded task, acceptance evidence and release gate. Continue independent safe work while a specific owner/professional dependency is pending. Do not stop after writing another plan.

**Start every task by checking live branch/HEAD/CI. End every task with exact files, evidence, tests, commit, remaining approvals and next executable task.**
