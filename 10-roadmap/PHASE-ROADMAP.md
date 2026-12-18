# Phase Roadmap — Black Scissor Spa OS

**Status:** Planning baseline; owner approval, business discovery and technical review are still required.  
**Rule:** A phase is complete only when its exit evidence exists. A document, mockup, code merge, passing unit test and production verification are different evidence levels. Dates and budgets are not committed until scope, inputs and estimates are validated.

## How to read this roadmap

- **What we do:** work performed in the phase.
- **What we build:** tangible product or engineering outputs.
- **Owner input:** information/decisions needed from the spa owner.
- **Dependencies:** what must be true before work can safely proceed.
- **Exit gate:** evidence required before calling the phase complete.
- **Not included yet:** work intentionally deferred.

Business discovery means learning how this particular spa actually operates before configuring software. It is not a technical task for the owner. We will collect the information in short, plain-language sessions/checklists, use examples, mark unknowns as pending, and ask the owner to approve the final record. Never invent missing service prices, durations, staff skills, policies or tax rules.

## Phase 0 — Repository and project foundation

**Purpose:** Keep one reliable source of truth and prevent project drift.

- Maintain the existing GitHub repository, governance, product blueprint, research, risk/decision registers, architecture notes and evidence standards.
- Keep this as a single-business Spa OS; do not turn it into multi-tenant SaaS without a new approved decision.
- Keep all project changes in this repository; no disconnected feature documents or duplicate mini-products.
- Use honest statuses: Planned → Designed → Implemented → Tested → Verified → Released → Monitored.
- Repository visibility is PUBLIC by explicit owner choice (2026-12-18); do not change it without separate explicit instruction. Treat contents as exposed. Never commit secrets, customer PII or production exports.

**Owner input:** Scope and repository source of truth are confirmed; PUBLIC visibility is owner-approved. No further visibility decision is pending.

**Exit gate:** Source of truth, single-business scope and decision process are recorded; visibility decision is recorded as PUBLIC.

**Not included:** Application implementation or claims of production readiness.

## Phase 1 — Business discovery (understand the real spa)

**Plain meaning:** We write down how the spa works today so the software matches reality. The owner is not expected to know technical terms.

### Discovery checklist, collected in small batches
1. Business identity: exact name, signboard address, map pin, phone, opening days/hours, official website and social links.
2. Services: each service name, what it includes, duration, cleanup/buffer time, price, add-ons and whether it needs a particular room/equipment.
3. People: staff names or internal identifiers, roles, services each person is trained/allowed to perform, shifts, breaks, leave and commission rules.
4. Rooms/equipment: three owner-reported treatment rooms to be mapped by actual use, capacity, equipment and maintenance/cleaning time.
5. Customer journey: enquiry channels, booking method, walk-ins, deposits, late arrivals, rescheduling, cancellations, no-shows and refunds.
6. Money: payment methods, discounts, tips, packages, memberships, gift cards, receipts, expenses, cash closing and accountant-approved tax/invoice rules.
7. Products and stock: products used per service, stock units, wastage, suppliers, reorder habits and purchase approval.
8. Marketing and communication: social accounts, Google Business Profile, consent process, preferred language, message templates and review handling.
9. Owner priorities: most time-consuming daily tasks, recurring mistakes, reports wanted, budget limits and launch priorities.

### How we will do it
- Ask short, grouped questions; do not overwhelm the owner with a long technical form.
- Accept “don't know yet”; record it as Open / To verify, never fill it with guesses.
- Use existing menus, bills, booking registers, shift sheets and stock lists as evidence where the owner chooses to provide them.
- Create a plain-language configuration workbook and ask the owner to approve it.
- Have a CA/legal professional review tax, invoice, employment and privacy obligations where needed.

**Outputs:** Verified business profile, service catalogue, staff-skill/shift matrix, room/equipment map, operating policies, finance/inventory rules, channel inventory and owner-priority list.

**Exit gate:** Owner-approved workbook; critical operational rules have no unresolved assumptions.

**Not included:** Building features based on unconfirmed details; competitor/location conclusions before the exact business location is verified.

## Phase 2 — Product, brand and experience specification

**Purpose:** Decide exactly what users will see and how the product should behave before coding.

### Product specification
- Lock MVP versus later enhancements; define module boundaries and canonical data ownership.
- Screen-by-screen requirements, user journeys, roles/permissions, empty/loading/error/partial-success states.
- Acceptance criteria, reporting definitions, automation placement and integration boundaries.
- Map every feature to an owner outcome and one canonical module.

### Brand identity and visual design (must happen before production UI coding)
- Preserve the owner-approved Concept B / B3 logo as immutable; do not explore, generate, redraw or reinterpret alternative logos.
- Prepare only exact-source B3 placements/exports that preserve the approved artwork; record raster/vector truth, crop provenance, clear space, minimum sizes and approved light/dark variants.
- Apply the locked palette (#0B0B0B, #B8995B, #E9D8C6, #F9F6F2), Playfair Display / Montserrat / Inter role mapping, and validate contrast, spacing, grid, borders, shadows, radii, icon style, imagery and motion.
- Decide the product's visual personality: premium, calm, modern, clean, trustworthy and easy for non-technical staff.
- Create reusable UI components: buttons, inputs, tables, cards, navigation, calendar, status, dialogs, notifications and charts.
- Create key screen mockups/prototypes for Owner, Manager, Front Desk and Staff; validate tablet and mobile use.
- Do not confuse spa customer-facing brand design with admin software usability: they should share identity, but admin UI must prioritize clarity and operational speed.

**Owner input:** Approve business facts, logo direction, brand tone, key screens and MVP boundaries.

**Outputs:** Approved product requirements, screen map, user flows, visual identity direction, design tokens, component inventory and clickable prototype.

**Exit gate:** Owner approves the MVP and visual direction; accessibility and responsive design review passes.

**Not included:** Production frontend coding or claiming a logo is final before owner selection.

## Phase 3 — Technical architecture and contracts

**Purpose:** Make the engineering plan safe and buildable.

- Select and confirm frontend/backend/database/hosting stack after evaluating cost, team capability, reliability and operational burden.
- Produce reviewed ERD, data dictionary, indexes, constraints and migration plan.
- Define API/OpenAPI contracts, validation, error formats and authorization for each endpoint.
- Define booking state machine, resource locking/concurrency and idempotency.
- Define payment/ledger/refund model and reconciliation.
- Define events, transactional outbox, durable queue, scheduler, retries, dead-letter queue and replay.
- Define file upload/storage, audit events, retention and privacy boundaries.
- Threat model, secret management, environment strategy, observability, backup/restore and deployment topology.

**Outputs:** Reviewed technical design pack and implementation sequence.

**Exit gate:** Backend/security review approves critical data, booking, payment, permission and recovery contracts.

**Not included:** Real provider account connection; credentials are deferred to Phase 10.

## Phase 4 — Platform foundation and design-system implementation

**Purpose:** Build the reusable base once, not redesign every screen separately.

- Initialize application repositories/packages and development/staging environments.
- Implement the approved design tokens and component library from Phase 2.
- Build responsive app shell, navigation, role-aware routes and global search/command entry where approved.
- Authentication, session handling, password reset and secure account recovery.
- Server-side RBAC, audit logging and administrative controls.
- Database migrations, API conventions, error handling and structured logs.
- CI checks, automated test harness, code quality/security scanning and deployment pipeline.
- Seed only clearly labelled synthetic/demo data.

**Outputs:** Working authenticated application shell, reusable design system and secure platform foundation.

**Exit gate:** Auth/RBAC/audit tests pass; key screens meet design/accessibility review; staging deployment works.

**Not included:** Full spa workflows or production integrations.

## Phase 5 — Core spa operations

**Purpose:** Make daily spa work usable without depending on AI or external platforms.

- Service catalogue, duration, buffers, pricing versions and add-ons.
- Customer records, consent and duplicate-safe CRM.
- Staff profiles, skills, shifts, breaks, leave and availability.
- Room/equipment setup, maintenance blocks and cleaning buffers.
- Calendar, appointment creation, walk-ins, waitlist, reschedule and cancellation.
- Availability validation and atomic booking/resource allocation.
- Check-in, service status, checkout handoff and appointment history.
- Operations tasks: opening/closing, room turnover, cleaning and equipment checks.
- Role-specific views for Owner, Manager, Front Desk and Staff.

**Outputs:** End-to-end booking-to-service workflow.

**Exit gate:** Real-database concurrency tests prove no double-booking; role and end-to-end workflows pass.

**Not included:** Advanced AI slot decisions; AI may later explain/recommend but deterministic rules decide availability.

## Phase 6 — Commercial, finance and inventory core

**Purpose:** Make every sale, payment and stock movement traceable.

- POS cart, invoice, receipt, discounts and tips with permissions.
- Cash/UPI/manual tender recording; gateway adapter can be prepared but account connection remains deferred.
- Deposits, partial/split payments, refunds and reconciliation.
- Immutable financial ledger and daily cash close.
- Packages, memberships, entitlements, gift cards and loyalty rules.
- Product catalogue, stock ledger, service consumption, wastage, returns and stock counts.
- Suppliers, purchase orders, receiving and approval thresholds.
- Expenses, commissions and verified revenue/profit reporting.
- Profit-leakage alerts for unpaid balances, discount exceptions, stock variance and reconciliation gaps.

**Outputs:** Auditable sales, payment, finance and inventory workflows.

**Exit gate:** Reconciliation, idempotency, refund, ledger-invariant and stock tests pass; tax/invoice rules receive qualified review.

**Not included:** Unapproved automatic purchases or silent financial adjustments.

## Phase 7 — Website, customer experience and Growth Studio

**Purpose:** Bring customers in and let them complete routine tasks without staff intervention.

- Public website, service pages, enquiry forms and booking entry.
- Customer self-service: booking, policy-bound reschedule/cancel, package balance, receipts and feedback.
- CMS and content publishing workflow.
- Technical SEO: metadata, canonical, sitemap, robots, structured data, mobile performance and accessibility.
- Local SEO after business address/Google listing is verified.
- Growth Studio: content calendar, campaign briefs, captions, creative briefs, asset library, approvals and scheduling preparation.
- Campaign/source attribution and analytics.
- Social platform publishing only after provider capability, account eligibility and approval are verified.

**Outputs:** Website, customer portal and integrated marketing workflow.

**Exit gate:** Security/privacy tests, crawl/index/schema checks, mobile booking tests, attribution and content approval tests pass.

**Not included:** Guaranteed rankings, unapproved publishing or fake social analytics.

## Phase 8 — Communications and embedded automation

**Purpose:** Remove repetitive reminders and manual follow-up while preserving consent and control.

- Shared durable automation engine with transactional outbox, queue, workers and scheduler.
- Contextual configuration inside Bookings, CRM, Growth, Inventory, Operations and Finance.
- Booking confirmation/reminder, cancellation/reschedule, lead SLA, waitlist, retention, package expiry, low stock, daily close and task reminders.
- WhatsApp/email/SMS adapters and delivery receipts when provider connection is later approved.
- Consent, opt-out, quiet hours, frequency caps, template versioning and send-time state checks.
- Idempotency, retries, dead-letter queue, safe replay, alerting, pause and kill switch.
- Owner-facing execution history and exception summaries; no separate automation mini-product.

**Outputs:** Durable, observable automations integrated into the user's normal workflow.

**Exit gate:** Duplicate, opt-out race, reschedule, provider timeout, worker restart, timezone, retry and DLQ replay tests pass.

**Not included:** Arbitrary user-written code or uncontrolled auto-messaging.

## Phase 9 — AI Copilot and business intelligence

**Purpose:** Add intelligence only after source data and permissions are reliable.

- Owner daily briefing and evidence-backed business questions.
- CRM retention and lead-conversion suggestions.
- Booking/capacity analysis and explanation.
- Growth content/campaign/SEO research and drafts.
- Inventory and procurement recommendations.
- Finance variance and leakage explanations.
- Report drafting and operational task preparation.
- Typed tools, least privilege, approval gates, action previews, audit trail and evaluations.
- Cost/latency budgets, rate limits, prompt-injection controls and global kill switch.

**Outputs:** Controlled Copilot embedded in existing modules.

**Exit gate:** Groundedness, privacy, permission, prompt-injection, duplicate-action and cost tests pass; owner approves allowed autonomy.

**Not included:** Autonomous diagnosis, self-approval, unapproved refunds/discounts/publishing/purchases or AI dependency for core operations.

## Phase 10 — Integrations and production hardening

**Purpose:** Connect real accounts only when the product is ready and prove production reliability.

### Integrations Hub
- Location: Administration → Settings → Integrations; Super Admin-controlled.
- Connect approved Instagram/Facebook, WhatsApp Business, Google Business Profile, payment, email/SMS and other selected providers.
- Review scopes, data exchanged, provider fees/limits and account eligibility before authorization.
- Secure OAuth callbacks, encrypted tokens, rotation, revocation, health checks, webhook verification and provider-specific failure handling.
- Show Connected only after authorization, required scopes and live health check succeed.

### Production hardening
- Production/staging separation, secrets manager, least privilege and access review.
- Monitoring, alerts, SLOs, logs and incident response.
- Backup and tested restore, RPO/RTO approval and rollback.
- Security review, dependency/secret scans, penetration testing as appropriate.
- Load, performance, concurrency, accessibility and recovery tests.
- SEO/analytics validation and controlled pilot.

**Outputs:** Verified provider connections and release-candidate production system.

**Exit gate:** All critical release gates pass with evidence; no unresolved critical/high defects; restore and rollback drills succeed.

**Not included:** Connecting every possible provider just because it exists; only owner-approved, useful and supportable integrations.

## Phase 11 — Pilot, handover and launch

**Purpose:** Prove the real spa team can operate the system.

- Train owner and staff by role with simple guides.
- Import only cleaned, approved business data.
- Pilot with controlled real bookings and payment records.
- Reconcile old and new records; monitor staff friction and customer impact.
- Fix launch blockers; document known limitations and support contacts.
- Obtain owner acceptance for workflows, permissions, reports and recovery.
- Launch with rollback plan and post-launch monitoring.

**Outputs:** Owner-operated production Spa OS, training material, runbooks and support process.

**Exit gate:** Owner signs acceptance, critical workflows operate reliably, staff can complete daily tasks and recovery procedures are understood.

## Cross-phase design and quality rules

- Brand/logo and visual language are selected in Phase 2; reusable design system is implemented in Phase 4.
- Keep one canonical home for each capability. Automations are embedded in domain workflows, not a disconnected top-level product by default.
- AI is cross-cutting and contextual; it is not a replacement for clear screens.
- Integration credentials and actual account connections are deferred to Phase 10.
- Core booking, front desk, POS and daily operations must work if AI or external providers fail.
- Every feature must state its owner benefit, time saved, subscription/tool impact, usability impact, business outcome, feasibility, risk and evidence.
- No invented ROI, provider capability, connected state, test result or launch claim.
- No timeline estimate until discovery, architecture, implementation capacity and budget are known.

## Suggested first delivery slice (MVP)

Do not attempt all 12 phases as one giant launch. First usable release should prioritize:
1. Secure login, roles and audit.
2. Services, staff/skills/shifts and rooms/equipment.
3. Customer CRM and booking/front desk.
4. Check-in/service status and appointment history.
5. POS/payment recording, receipts and daily close.
6. Essential owner dashboard and operational reports.
7. Essential transactional notifications through an approved provider or clearly supported manual fallback.

Advanced social publishing, deep AI autonomy, forecasting and broad provider integrations should follow after core workflows are stable.

## Current truth / starting point

At the time this roadmap was expanded, the repository contained planning documents but no verified application implementation. Phase 0 documentation foundation exists; Phase 1 discovery is incomplete. Phases 1–11 are not complete. Confirm current status from repository evidence before reporting progress.


## Mandatory implementation directive and expanded execution gates

The binding step-by-step instructions for the coding/research agent are in `13-final-audit/MASTER-AGENT-EXECUTION-DIRECTIVE.md`. That document expands the delivery sequence into repository baseline, discovery, brand assets, UX prototype, architecture, platform, core operations, finance/inventory, website/growth, automation, AI, integrations/launch and post-launch monitoring.

**Location gate:** The exact Black Scissor Spa physical address is still not accessible from the referenced earlier signboard/banner image. It must remain `UNVERIFIED — OWNER SOURCE REQUIRED`. Do not use the owner's personal city as business location and do not publish local SEO/location claims until the owner-approved source is available.

**Implementation rule:** This roadmap is not a claim that frontend/backend have been built. The agent must inspect the current tree, create executable source where absent, and complete vertical slices with tests and staging evidence. More documentation alone cannot close an implementation phase.


## Location discovery update — owner signboard supplied

The signboard image now provides an owner-sourced address transcription: **owner-sourced street-address transcription (exact address intentionally omitted from this public repository)** The signboard source includes phone candidates; exact numbers are intentionally omitted from this public repository pending current ownership verification and owner publication approval.

This advances the business location from unknown to **OWNER-SOURCED / MAP NOT YET VERIFIED**. Next verify exact map pin, postal code, entrance/parking directions, contact ownership and opening hours with owner-approved evidence before public launch. Local competitor research may proceed at area level but must distinguish map listings from confirmed direct competitors.


## Additional domain implementation order — CRM, calls, follow-ups and website intelligence

Before production AI messaging or social automation, complete:
1. Canonical customer identity, contact points, purpose-specific consent and suppression.
2. Lead pipeline, source attribution, owner assignment, activity history and mandatory next action.
3. Website forms and first-party attribution capture.
4. Follow-up queue, SLA, reminders, quiet hours, dedupe and stale-task cancellation.
5. Telephony provider adapter, inbound/missed call webhook, callback workflow and test evidence.
6. Booking/customer lifecycle, attendance and payment reconciliation.
7. Feedback, complaint handling and honest review request.
8. Approved offer catalogue and controlled re-engagement.
9. Omnichannel inbox and staff handoff.
10. GA4/GTM/Search Console staging instrumentation and OS-native analytics.
11. Official WhatsApp/Meta integrations after consent, account eligibility, API scopes and provider health checks.
12. AI intelligence and execution only after brain governance and adversarial tests pass.

See `05-business-domains/LEAD-TO-CUSTOMER-LIFECYCLE.md`, `04-experience-design/WEBSITE-ANALYTICS-AND-CONVERSION-INTELLIGENCE.md` and `06-ai-copilot/AI-BRAIN-GOVERNANCE-AND-VERIFICATION.md`.


## Pre-agent readiness and evidence correction — 2026-12-18

Before Muse receives implementation tasks, use FINAL-PRE-MUSE-GATES.md as the gate checklist, STAFFING-PLAN-AND-ENGINEERING-BENCHMARKS.md for capability/staffing planning, and AI-INTELLIGENCE-AND-EVALUATION-SPECIFICATION.md for AI requirements. The master execution directive remains binding.

**Location status — owner decision 2026-12-18:** The owner selected the existing signboard address transcription as the working address source: owner-sourced street-address transcription (exact address intentionally omitted from this public repository) Do not ask the owner to resend the signboard merely to repeat this decision. Still verify the map pin, postal code, entrance/parking, phone ownership and opening hours before public SEO, Google Business Profile or customer-facing publication. The address is owner-selected transcription, not independently map-verified.

**Current CI evidence:** Runs 23, 24 and 25 completed successfully for install, typecheck and production build. Lockfile reproducibility remains open; no committed package-lock was found. See implementation status and final audit.


## Independent re-audit correction — 2026-12-18

The owner-sourced signboard transcription is preserved in this repository and may be used as a preliminary research reference. The original signboard image was not independently re-inspected during the latest repository audit. Keep its status as OWNER-SOURCED TRANSCRIPTION; verify spelling, current phone ownership and owner approval before publishing. Map pin, postal code, entrance/parking directions and opening hours remain unverified. This supersedes any roadmap wording that says the address itself is entirely unavailable, but does not upgrade it to map-verified.

See `13-final-audit/REPOSITORY-AUDIT-2026-12-18.md` for the latest source-tree inventory and implementation verdict.


## Owner decisions and next actions — 2026-12-18

- Repository visibility is **PUBLIC by owner choice**. Do not change it unless the owner separately and explicitly instructs a visibility change. Keep credentials, secrets, customer data and production exports out of the repository.
- Use the existing signboard transcription as the working business address. Next location tasks: verify map pin and postal code; confirm the two transcribed spa phone numbers belong to the business; confirm entrance/parking directions and opening hours. Do not publish unverified details.
- Continue core software work independently of those remaining location checks: lockfile/CI reproducibility, auth/RBAC/audit foundation, database schema/migrations and the first booking vertical slice.


## Decision alignment — 2026-12-18
- GitHub visibility: PUBLIC by owner decision; no change without separate explicit instruction.
- Address: use existing signboard transcription as working source. Do not ask owner to reconfirm the same transcription. Verify map pin, postal code, phone ownership, entrance/parking and opening hours before public-facing use.


## Agency delivery and website/integration dependencies — 2026-12-18
The agency-grade blueprint, public website/two-way sync, Integration Hub and frontend specifications are canonical inputs for future phases. Add gates in order: recover/approve brand source assets; owner discovery; architecture and data/API ownership; secure auth/RBAC; booking vertical slice; POS/finance; website CMS and booking funnel; provider integrations; SEO/reviews; growth automation; AI. Do not parallelize tasks with unresolved shared schema/API dependencies. Google review integration is not a launch dependency if API ownership/scopes are unavailable; use a compliant official review link/manual workflow instead.


## Architecture and team traceability addendum — 2026-12-18
Use the canonical workflow registry, three-layer experience architecture, navigation/domain ownership map, 22-domain requirements traceability master, benchmark-to-test mapping and delivery squad model linked from README and MUSE-START-HERE. These artifacts clarify the single Black Scissor Spa product architecture; they do not alter the meaning or sequence of roadmap Phase 0–11. Workstream parallelization must respect shared schema/API and transactional dependencies. Documentation IDs require reconciliation before implementation.
