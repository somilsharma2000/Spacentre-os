# Agency-Grade Delivery Blueprint & Master Production Checklist

**Client/brand:** Black Scissor Spa  
**Delivery model:** Multi-discipline agency operating model coordinated through Muse.  
**Authority:** Subordinate to the Project Constitution, Decision Register and Master Agent Execution Directive.  
**Status:** Delivery specification. Roles are capabilities, not confirmed hires or independently running agents.  
**Scope:** Complete brand, website, customer experience and business OS; single business only.

## 1. Agency operating model

### Executive leadership and governance
- Executive Producer / Delivery Director: scope, priorities, capacity, dependencies, milestones and owner reporting.
- Product Director / Spa Domain Strategist: business outcomes, domain boundaries, discovery, requirements and acceptance.
- Creative Director: brand consistency, art direction, visual quality and creative approvals.
- Technical Director / Solution Architect: architecture, integration boundaries, maintainability and technical decisions.
- Independent Devil's Advocate: challenges assumptions, complexity, security, cost, vendor lock-in, resilience and evidence; never self-approves authored work.
- Owner: final authority for business facts, policies, brand approval, spend, legal commitments and launch.

### Specialist workstreams
1. Brand strategy and identity design.
2. Graphic design and production artwork.
3. UX research and service design.
4. UI design system and prototyping.
5. Public website and CMS engineering.
6. Frontend application engineering.
7. Backend/domain engineering.
8. Data architecture and database engineering.
9. API and integration engineering.
10. Booking/resource scheduling specialist.
11. POS, payments and finance specialist.
12. CRM, reception and telephony specialist.
13. SEO, local SEO, GEO and content strategist.
14. Growth, campaign and attribution specialist.
15. Photography/art direction and media production.
16. Copywriting and content governance.
17. QA automation and test engineering.
18. Accessibility and performance specialist.
19. AppSec/privacy engineering.
20. DevOps/SRE and disaster recovery.
21. Analytics/data quality engineering.
22. AI product/evaluation engineering.
23. Customer success/service recovery specialist.
24. Spa operations/SOP and training specialist.
25. Finance/CA and legal/privacy reviewers (qualified external human review where needed).

Muse may coordinate workstreams sequentially or in parallel only when its runtime actually supports it. Never state agents are running, reviews completed or work parallelized unless observable evidence exists. Human specialists remain required for regulated/legal/tax decisions, security sign-off and owner acceptance.

## 2. Delivery governance and workflow

Every work package must include: unique ID; user/business outcome; in/out of scope; source evidence; assumptions; dependencies; owner; risk tier; required reviewers; affected domains/screens/entities/APIs/events; acceptance criteria; tests; rollback; cost; status; evidence links.

Workflow:
1. Discover current business reality and user needs.
2. Audit current repository and existing decisions.
3. Define user journey and measurable outcome.
4. Explore alternatives; Devil's Advocate records counterproposal.
5. Approve scope and design.
6. Implement smallest end-to-end vertical slice.
7. Test happy path, edge cases, concurrency, permissions and outages.
8. Independently review high-risk work.
9. Owner UAT and explicit approval.
10. Release with rollback and monitoring.
11. Measure outcome and improve.

Never treat a document, mockup, generated asset, code merge, passing build, staging test and production verification as interchangeable.

## 3. Master deliverable checklist

### A. Brand strategy and identity
- [ ] Brand positioning, promise, audience, differentiators and proof points.
- [ ] Brand personality, voice, vocabulary, tone by channel and prohibited claims.
- [ ] Approved logo source recovered; editable vector master reconstructed only against exact reference.
- [ ] Primary, horizontal, stacked and monogram lockups.
- [ ] Black, white, reversed, bronze-accent, light and dark variants.
- [ ] Clear-space, minimum size, misuse and background rules.
- [ ] Favicon, PWA/app icon, social avatar, watermark, signage and print exports.
- [ ] Palette sampled from approved reference; HEX/RGB/CMYK/Pantone approximations documented only after sampling and print proof.
- [ ] Font selection, Devanagari support decision and licence evidence.
- [ ] Iconography, illustration, photography, layout, motion and chart art direction.
- [ ] Asset source, rights, consent, version, checksum and owner approval manifest.
- [ ] Trademark similarity review by qualified reviewer; no clearance claim without legal review.

### B. Brand and marketing asset production
- [ ] Website hero art direction and real approved photography.
- [ ] Interior, treatment-room, therapist, equipment and product photo shot list.
- [ ] Service category image set with accurate service-to-image mapping.
- [ ] Social templates: feed, story, reel cover, carousel, offer and testimonial (only genuine consented review).
- [ ] Google Business Profile photo/post templates.
- [ ] Service menu, price list, brochure, gift card, membership card, referral card and aftercare cards.
- [ ] Staff uniform/name badge/signage direction if requested.
- [ ] Campaign copy variants and CTA system.
- [ ] Video/reel storyboard, shot list, captions, subtitles and licensed audio rules.
- [ ] No invented premises, staff, credentials, outcomes, discounts, reviews or treatment claims.

### C. Public website
- [ ] Sitemap, information architecture, user journeys and conversion goals.
- [ ] Home, About, Services index, service detail pages, pricing only when approved, offers only when real, gallery, team only with consent, FAQs, contact/location, policies, booking, privacy and accessibility pages.
- [ ] Mobile-first layouts, responsive image delivery, accessible navigation and fast booking CTA.
- [ ] Booking journey and customer self-service account/booking lookup where approved.
- [ ] CMS with draft/review/approve/publish/version/rollback.
- [ ] Structured data, technical SEO, local SEO, content SEO, GEO/AI-search discoverability.
- [ ] Google Business Profile link/review display with policy-compliant API or official link/embed; no scraping or fake reviews.
- [ ] Search Console, Analytics/consent management and conversion event governance.
- [ ] Domain/DNS/HTTPS/redirect/sitemap/robots/canonical/404/301 setup.
- [ ] Website ↔ Spa OS two-way data contracts and sync health.
- [ ] Contact forms, booking requests and inbound leads route to CRM with dedupe and consent.
- [ ] Owner-approved public copy and factual verification.

### D. Admin OS and frontend
- [ ] Design tokens and reusable component library.
- [ ] Responsive role-based app shell and navigation.
- [ ] Owner Command Center, Manager Operations, Front Desk Today Desk, Staff My Day, Finance, Marketing.
- [ ] Every screen: loading, empty, error, stale, denied, conflict, offline/degraded and partial success.
- [ ] Real forms, validation, search, filters, pagination, sorting and bulk action safeguards.
- [ ] Role-specific routes, server authorization and field-level data minimization.
- [ ] Audit timeline, approvals, notifications, automation controls and integrations hub.
- [ ] No dead buttons, fake KPIs, placeholder routes labelled complete or unverified connected badges.

### E. Backend and data
- [ ] Approved architecture decision and environment diagram.
- [ ] Database ERD, data dictionary, migrations, indexes and retention plan.
- [ ] Domain services, validation, state machines and invariants.
- [ ] Authentication, sessions, MFA plan, RBAC/ABAC and object-level authorization.
- [ ] API contracts/OpenAPI, versioning, pagination, idempotency and rate limiting.
- [ ] Event catalogue, outbox, queue, retry, DLQ, replay and scheduler.
- [ ] Audit log, immutable finance/stock ledgers and correction/reversal workflows.
- [ ] Search, file/media storage, export/import and data subject request workflows.
- [ ] Backups, restore tests, monitoring, alerts, incident and rollback.
- [ ] Synthetic fixtures only; no production PII in Git.

### F. Core business vertical slices
- [ ] Service catalogue → availability → booking → confirmation.
- [ ] Lead/enquiry → CRM → follow-up → booking conversion.
- [ ] Booking → arrival → check-in → service session → completion.
- [ ] Staff shifts/skills + room/equipment capacity → conflict-safe allocation.
- [ ] POS → invoice → payment confirmation → ledger → reconciliation.
- [ ] Inventory consumption → stock movement → reorder → purchase → receipt.
- [ ] Package/membership sale → liability → redemption → expiry/refund.
- [ ] Complaint → triage → resolution approval → follow-up.
- [ ] Consent capture/revoke → communication suppression.
- [ ] Owner reporting → source evidence → decision/action approval.

### G. Integrations and synchronization
- [ ] Provider inventory, capability matrix, cost/limits and owner approval.
- [ ] Google Business Profile, Google reviews, Google Maps link, Search Console and Analytics.
- [ ] Instagram/Facebook professional accounts where eligible.
- [ ] WhatsApp Business Platform, SMS, email and voice/call providers.
- [ ] Payment gateway, accounting/export, calendar and cloud storage as approved.
- [ ] OAuth scopes, credential vault, webhook verification, sync cursor, idempotency, retry, DLQ and disconnect.
- [ ] Two-way field ownership, conflict resolution, deletion/opt-out propagation and reconciliation.
- [ ] Integration connection status based on live health evidence.
- [ ] Core OS remains operational when every provider is unavailable.

### H. SEO, GEO and reputation
- [ ] Keyword/topic research based on real services and service area.
- [ ] Unique helpful page per genuine service; no doorway/city-page spam.
- [ ] Use only an accurate schema.org type appropriate to the verified massage-spa business (evaluate DaySpa/Spa/LocalBusiness eligibility at implementation time); never use BeautySalon schema unless owner later expands scope.
- [ ] Name/address/phone consistency after owner verification.
- [ ] Google Business Profile category, services, photos, hours and booking URL after access/owner approval.
- [ ] Review request flow only to genuine customers; no gating, incentives or fake reviews.
- [ ] Reviews sourced through official approved methods; comply with platform display/API terms.
- [ ] Review response drafts with human approval; complaint escalation.
- [ ] GEO: clear entity facts, service descriptions, author/source trust, FAQs and crawlable content; no guarantee of AI-search placement.
- [ ] Measure impressions, clicks, calls, direction requests, booking conversion and review response with privacy-aware analytics.

### I. QA, security and launch
- [ ] Unit, integration, contract, E2E, concurrency, security, accessibility, visual regression and load tests.
- [ ] Browser/device matrix; keyboard/screen reader/zoom/reduced-motion checks.
- [ ] OWASP ASVS-aligned security review; dependency/secret scans; threat model.
- [ ] Privacy notice, consent, retention, access/export/deletion workflows reviewed.
- [ ] CA review of GST, invoices, refunds, packages, commissions and accounting treatment.
- [ ] Backup restore, rollback, provider outage and incident drills.
- [ ] Staff SOPs, training and UAT.
- [ ] Pilot exit gates, owner sign-off, launch checklist, support ownership and monitoring.
- [ ] No production launch while critical/high risk remains unresolved.

## 4. Definition of done by deliverable type
- Design: owner-approved source, responsive prototypes, interaction states, accessibility review.
- Brand asset: actual editable source, exported files, provenance/licence, QA and approval.
- Website: deployed named environment, real domain/HTTPS, crawl/SEO checks, working forms and verified OS integration.
- Backend: migrations, API contracts, authorization, observability, failure/recovery tests.
- Integration: authorized live account, scopes, successful sync both directions, reconciliation and disconnect test.
- Release: CI, QA, security, UAT, backup/restore, owner approval and rollback evidence.

## 5. Current project status and blockers
- Repository is public by owner decision. Never commit secrets or customer data.
- Current app is a small Next.js preview shell. Backend, database, auth and real business workflows remain unimplemented.
- Exact logo/dashboard/brand-board binaries were not present in audited Git tree. Recover the original references or request reattachment; do not invent an “original”.
- Business hours, services, prices, durations, staff skills/shifts, room map, policies, domain, social accounts, payment/messaging providers, tax settings and budget remain unconfigured.
- Three rooms/five staff are owner-reported planning inputs, not live records.
- Google review connection and all other provider connections remain planned until account authorization and live verification.

## 6. Work prioritization
P0: repository/secret hygiene, business discovery, brand asset recovery, domain decisions, auth/RBAC/audit, schema/API contracts, first booking vertical slice, booking integrity, backup/restore.
P1: front desk/service delivery, POS/ledger, inventory, website booking, consent-aware communications, customer success, integration hub and Google profile/reviews.
P2: advanced campaigns, voice, AI actions, advanced analytics and optional integrations after deterministic workflows are stable.

## 7. Reporting contract
Every report lists exact changed files, branch/commit/PR, implemented vs designed vs tested, commands and results, evidence, blockers, risks, owner decisions, costs and next resume point. No claim of “complete” without per-domain acceptance evidence.
