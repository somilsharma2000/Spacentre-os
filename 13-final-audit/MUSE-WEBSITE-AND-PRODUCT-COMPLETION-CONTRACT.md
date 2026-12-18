# Muse Website & Complete Product Completion Contract — Black Scissor Spa

**Authority:** Owner instruction 2026-12-18; subordinate to project constitution, decision register and final visual design lock.
**Purpose:** Define what complete means. This is an implementation contract, not evidence that work is already implemented.

## 1. Product truth and release boundary
The current repository is a frontend preview shell plus specifications. The public website is not implemented. The admin preview is not a working business OS. No backend, production database, authentication, real business workflows, live integrations or production release may be implied by a mockup or route shell.
Build one dedicated single-business Black Scissor Spa system for Phase 1, with three connected layers:
- Operations: service catalogue, staff/resources, appointments, front desk, service delivery, POS, finance and inventory.
- Growth: public website, enquiry/reception, CRM, SEO, content/campaigns, customer communication, feedback and retention.
- Intelligence: evidence-backed reporting, owner briefing, anomaly detection and permission-bounded AI, only after source data and controls exist.
Quality, privacy, security, reliability, data lineage, accessibility and observability are cross-cutting release controls.

## 2. Public website — required information architecture
The public website owns /. The existing admin preview moves to /admin. Public and admin share one authoritative backend and business configuration; do not create parallel hard-coded catalogues.
Required public routes:
- / — premium editorial homepage.
- /services — approved service categories and catalogue; no invented price, duration, inclusions or claims.
- /services/[slug] — only for approved published service records.
- /about — owner-approved business story and identity.
- /gallery — accepted illustrative imagery, never represented as actual premises/staff.
- /contact — verified contact/address/hours and safe enquiry path.
- /book — appointment request/booking flow. Until real availability and confirmation exist, label it Request an Appointment and never imply a confirmed booking.
- /privacy and /terms — business-specific documents, draft/unpublished until legal review and owner approval.
- /admin — authenticated OS entry after auth is implemented. Before that, preview must be unmistakably labelled preview/no-auth and contain no real records.
Shared requirements: responsive desktop/tablet/mobile; semantic HTML; keyboard navigation; visible focus; reduced-motion support; WCAG 2.2 AA review; metadata, canonical URLs, sitemap, robots, Open Graph, descriptive alt text, structured data only for verified facts, local SEO and consent-respecting analytics.
Forms must validate server-side, persist safely, rate-limit, prevent spam, show truthful success/failure, support retry without duplicate records, log minimal data and expose a human follow-up queue.
No dead links, inert buttons, fake reviews/ratings/offers/availability/contact details or placeholder content that looks real. Do not publish phone candidates, hours, map pin, service pricing or operational policies until verified. Never expose internal notes, customer PII, staff private data or admin APIs publicly.
Performance targets: LCP <=2.5s, INP <=200ms, CLS <=0.1 at the 75th percentile when field data exists. Before launch, report lab methodology and do not claim field performance without field data.

## 3. Homepage composition and creative rules
Follow 04-experience-design/FINAL-VISUAL-DESIGN-LOCK.md exactly:
1. Header with exact approved B3 asset, navigation and one clear appointment CTA.
2. Hero with existing accepted spa photography, HTML headline/copy and appointment/contact CTAs.
3. Verified trust/value strip only; hide if no verified facts.
4. Service overview from approved service records.
5. Featured treatments only when catalogue details are approved.
6. About/story.
7. Curated gallery with illustrative representation clear where appropriate.
8. Offers/packages/membership hidden until actual terms exist.
9. Genuine reviews only from a permitted source; no synthetic rating/count.
10. Verified contact/location and FAQ.
11. Footer with navigation, contact, privacy and terms.
B3 is immutable. No redraw, recreation, reinterpretation, replacement monogram, CSS BS logo or generated logo. If exact source artwork is unavailable, record the precise asset blocker and continue unrelated implementation. Preserve originals and hashes; derivatives are separate and traceable. Never describe a raster crop as vector artwork.
Use canonical palette and typography in the design lock. Bronze is an accent, not small body text on light surfaces unless measured contrast passes. Public website and admin have distinct visual systems.

## 4. Website-to-OS data contracts
- Services, prices, durations, availability, offers, contact details and policies come from one approved business configuration/catalogue.
- Public enquiry creates a durable lead record with source, applicable consent evidence, timestamp and deduplication strategy.
- A booking request is not a confirmed appointment. Only the server-side booking workflow can confirm after atomic staff/room/equipment checks and required policy/payment steps.
- Customer-visible status reflects persisted source-of-truth state, never fake confirmation.
- Customer identity, consent and privacy lifecycle are shared across web, reception and communications.
- Do not collect unnecessary sensitive health information. Consultation/contraindication workflows are protected, role-limited and professionally reviewed.
- Admin changes to public catalogue/content require authorization, audit, preview and explicit publish approval.
- Use transactional outbox/inbox, idempotency, bounded retries, dead-letter handling and reconciliation for asynchronous delivery. No website-only parallel database.
- Public endpoints require rate limiting, abuse protection, validation, output allow-listing and server-side authorization for non-public data.

## 5. Full OS completion scope
All 22 domains D01–D22 and canonical workflows WF-001…WF-036 must be reconciled to source requirements, screens S01–S22, API contracts, physical entities, roles/permissions, events, failure paths, tests and evidence. Preserve existing IDs; planning IDs do not become production contracts without reconciliation.
Minimum product scope: owner-approved versioned business configuration; secure identity/sessions/MFA/server-side RBAC/object authorization/audit; PostgreSQL schema and reviewed migrations/backups/restore; services/pricing/staff skills/shifts/rooms/equipment; customer/lead/consent CRM; atomic multi-resource availability/booking; reception/check-in/service/turnover/hygiene; POS/invoices/payments/refunds/cash close/immutable finance; inventory ledger/procurement; consent-aware communications; feedback/complaints/reviews; website CMS/SEO; role-filtered reporting with lineage; least-scope integrations and verified webhooks; read-only grounded AI only after controls, with approved actions requiring preview/approval/authorization/audit; private Owner Personal Assistant isolation; CI/tests/observability/incident/backup/rollback/cost controls.

## 6. Real-business discovery — hard configuration gate
Never invent legal/business identity, hours, services, prices, durations, staff names/skills/shifts, room/equipment assignment, deposits, cancellation/refund/no-show rules, tax/GST treatment, payment provider, supplier costs, membership terms, consent wording, privacy retention, domain/social handles, map pin, phone ownership, budget, volume or launch date.
Historical address and phone candidates in project records are owner-sourced transcription/candidates, not independently verified publication facts. Verify map pin, postcode, entrance/parking, phone ownership and business hours before public release.
Muse should prepare the full configuration UI, validation, schema and draft states without seeding invented production values. Deliver a concise activation packet with each exact owner/professional decision, why needed, safe options and release impact. A business-specific public launch cannot honestly be 100% complete while legally/materially required facts and owner approvals remain unknown.

## 7. Technical implementation and engineering quality
Use the technology decision record as a recommendation baseline, then run reproducible spikes before locking dependencies. Keep a modular monolith and one transactional source of truth. Avoid unnecessary microservices, Kubernetes, Kafka, Redis, vector databases and multiple ORMs without measured need.
Required controls: genuine lockfile and deterministic clean CI install; typecheck/lint/unit/integration/E2E/accessibility/security/dependency/build checks; PostgreSQL integration and booking/stock concurrency tests; payment/webhook replay, authorization/IDOR, consent race and restore-drill tests; secrets outside Git; environment separation; least privilege; secret/dependency scanning; reviewed migrations; traces/logs/metrics/error reporting/actionable alerts; no weakened tests or synthetic fixtures presented as real data; independent Devil's Advocate review of booking, money, privacy/security, inventory, integrations and AI tools.

## 8. Required evidence and status semantics
For every feature/requirement record canonical requirement/workflow/screen IDs; exact source document/clause; route/screen, API, entity/migration, role/permission, event and failure recovery; automated test IDs and exact command/result; commit SHA, CI run, environment, timestamp, reviewer and artifact; known limitations and rollback/recovery.
- Planned: not designed.
- Designed: specification exists.
- Implemented: code and persistence exist.
- Tested: required automated tests passed with recorded output.
- Verified: representative UAT and independent evidence passed.
- Released: owner-approved release to target environment.
- Monitored: telemetry/alerts and incident ownership active.
No overall 100% complete claim while any required item is only Planned/Designed/Implemented, a critical test is missing/failing, a P0/P1 risk remains, material business configuration is unknown, or owner/legal/CA approval is outstanding. Product build complete in staging and business publicly launched are separate gates.

## 9. Final acceptance sequence
1. Reconcile every source requirement without duplicate or lost clauses.
2. Complete owner discovery packet and mark every value verified or unconfigured.
3. Ingest exact approved brand assets and prove hashes in Git.
4. Deliver high-fidelity responsive public website and approved content routes.
5. Deliver authenticated admin and operational workflows.
6. Prove lead → booking → allocation → check-in → service → checkout → reconciliation end-to-end.
7. Prove role permissions, audit, concurrency, idempotency, provider failure and recovery.
8. Pass accessibility, security, performance, SEO, privacy and backup/restore gates.
9. Conduct representative owner/reception/staff/customer usability sessions and fix critical findings.
10. Obtain owner sign-off, release approval, monitored runbook and rollback proof.
Stop affected work on a failed gate, report the exact blocker and continue independent safe work. Never hide blockers by downgrading scope or relabelling a mockup as a working feature.