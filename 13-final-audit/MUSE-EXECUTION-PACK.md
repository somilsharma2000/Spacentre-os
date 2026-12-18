# Muse Execution Pack — Black Scissor Spa (Binding)

Repository: https://github.com/somilsharma2000/Spacentre-os
Latest documentation handoff branch: docs/master-os-muse-execution-upgrade
Previous source branch: docs/autonomous-delivery-operating-model (reconcile only; do not use as the latest handoff)
Product: Black Scissor Spa — single-business Massage Spa Business OS.

This is an execution handoff, not another planning request. Inspect, implement, test, verify, commit and report. The binding implementation map is `MUSE-BUILD-ARCHITECTURE-AND-PHASE-PLAYBOOK.md`; the actual gaps and release evidence are in `PRODUCTION-COMPLETION-MASTER-REGISTER.md`. Read both before implementation. Muse builds the website, CRM, lifecycle, backend, database, automations and AI; the owner is not expected to supply technical architecture.

## 1. Latest owner decisions

1. Logo: Concept B variation B3 is final. Generated B3 logo and generated logo variations are accepted. Do not ask for external original recovery. Do not invent a new logo or generate replacements.
2. Photography: generated spa photos shown in owner-shared boards are accepted. Reuse them; do not generate duplicates. Copy actual binary source files to repository asset folders.
3. Palette: Onyx Black #0B0B0B, Champagne Bronze #B8995B, Warm Beige #E9D8C6, Ivory #F9F6F2. Supporting Deep Mocha #3B2A1F and Sage Olive #7A8F6A. Bronze restrained; contrast and print QA still required.
4. Type roles: Playfair Display for display/headings, Montserrat for marketing/subheadings, Inter for admin/body/UI. Check licensing and glyph coverage. Avoid unpinned remote font imports in production.
5. Public website is not implemented. app/page.tsx is an admin preview shell. Public website must own /; admin shell moves to /admin.
6. An owner-sourced street-address transcription exists in project context. Keep exact street address out of this public repository; verify map pin/postcode and owner publication approval before public use.
7. Phone candidates exist in owner-supplied source material. Keep exact numbers out of this public repository; verify current ownership/control and owner publication approval before use.
8. Unknown: opening hours, verified email/domain/social handles, exact legal entity, service catalogue, prices, durations, offers, policies, staff details and genuine reviews.
9. The boards contain synthetic placeholders: +91 98765 43210, connect@blackscissorspa.in, www.blackscissorspa.in, @blackscissorsspa, 4.7/128 reviews, 24 bookings, ₹56,800 revenue, 87% utilization, 30% OFF and sample membership benefits. Never publish these as facts.
10. Repository is the single source of truth. Do not merge PR #1 or push to main unless owner authorizes it. Do not deploy, purchase services, connect providers or publish listings without owner approval.

## 2. First actions

- Fetch latest branch, git status, recent commits, package manager, lockfiles, scripts, CI, routes and deploy configuration.
- Read README, Project Constitution, Decision Register, Master Product Blueprint, architecture, backend/API/data model, public website spec, UX, brand DNA, asset manifest, website creative brief, security, AI charter, release gates and this file.
- This pack supersedes earlier recovery-only wording.
- Inspect existing code before editing. Do not assume a spec means a feature exists.

## 3. Asset ingestion — no generation

Expected folders:
public/brand/source/boards/
public/brand/source/logo/
public/brand/source/photography/
public/brand/logo/
public/brand/icons/
public/brand/website/hero/
public/brand/website/services/
public/brand/website/gallery/
public/brand/website/textures/
public/brand/social/
public/brand/print/

- Locate actual owner-shared generated image files available in Muse's authorized project/chat assets or local handoff.
- Preserve complete source boards unchanged under source/boards/.
- Copy individual logo and photo binaries to source folders. Create optimized derivatives separately.
- For B3, use accepted generated B3 artwork/variation. If only a board composite exists, crop the selected panel carefully without redesign. Label as raster crop; do not claim vector/editable.
- Copy separate reception, treatment room, facial, massage and product still-life images if available. Avoid text-heavy promo crops when a clean photo exists.
- Record asset ID, source filename, parent board, crop coordinates, width/height, format, SHA-256, generation/illustrative status, destination, optimization and approval state in ASSET-CATALOGUE-AND-PROVENANCE.md.
- Do not regenerate any existing accepted visual. If a binary cannot be accessed, report the exact missing file; do not create fake placeholders or broken paths.
- Never overwrite source originals.

## 4. Homepage / Category 03 build

Read WEBSITE-CREATIVE-ASSET-PRODUCTION-BRIEF.md and PUBLIC-WEBSITE-AND-TWO-WAY-SYNC-SPECIFICATION.md.

Routes: /, /services, /services/[slug], /about, /gallery, /contact, /book, /privacy, /terms.

Homepage order:
1. Responsive header with B3, nav and Book Appointment.
2. Hero with HTML headline, concise support copy, CTA(s), accepted photo and safe space.
3. Verified trust/value strip only.
4. Services cards: massage-spa modalities only; exact names and service descriptions require owner approval. Do not add salon, hair, nail, makeup or unrelated beauty services.
5. Featured treatments with approved descriptions, inclusions, duration and price only when available.
6. About/brand story.
7. Gallery with accepted generated photos; mark them illustrative, not actual premises.
8. Offers/packages/membership hidden until owner approves terms.
9. Genuine reviews only from approved source.
10. Location/contact with verified data only.
11. FAQ with approved policies.
12. Footer with verified channels and legal links.

Hero requirements:
- Desktop target 1920×900; mobile separately art-directed 1080×1350. No stretched crop.
- Dark negative space for headline/logo, photo focal point on right, warm amber light, ivory linens.
- B3 artwork is exact accepted generated source, not typed BS or substitute lotus/scissors icon.
- HTML text/CTA, no embedded fake copy/logo/phone/offer in image.
- Next Image sizes/priority for hero and lazy loading below fold.
- Test 360/390/430/tablet/1366/1920; no clipped CTA/logo or horizontal overflow.

## 5. Admin/public separation

- Move existing admin preview shell from app/page.tsx to app/admin/page.tsx (or equivalent route group).
- Preserve no-live-data safeguards; label preview clearly until auth/backend exists.
- Public site owns root route /. Do not let admin shell remain the public homepage.
- Same brand tokens and B3 source, different density for public marketing vs operations.
- Admin controls must not claim to save until backend and server-side authorization exist.

## 6. Critical mistakes to avoid

- Do not treat mockup figures as real: 24 bookings, ₹56,800, 87%, 4.7/128 reviews, 30% offer, fake membership perks.
- Do not publish sample phone/email/domain/social from the board.
- Do not mark address fully map-verified; do not invent hours, service prices, duration, policies, reviews or staff credentials.
- Do not fake Google, Meta, WhatsApp, payment or analytics integrations. Connected requires OAuth/scopes plus successful live health check.
- Do not scrape reviews, gate reviews or manufacture social proof.
- AI must not make booking conflict, refund, ledger, permission or publishing decisions without deterministic server-side authorization and human approval.
- No secrets in client bundle, logs, screenshots or repo.
- No second database, shadow CMS or duplicate source of truth.
- Existing stack: Next.js 16.5.3, React 19.2, TypeScript 5.9. Do not replace stack casually.
- No dead buttons, fake success toasts, fake loading or forms that do not submit.
- Do not weaken/delete tests to make CI green. Report NOT RUN if command unavailable.

## 7. Engineering quality

- TypeScript strict; small reusable components; clear domain boundaries.
- Server components by default; client components only for actual interactions.
- Semantic HTML, keyboard navigation, visible focus, reduced motion, WCAG 2.2 AA target.
- Responsive layout, image optimization, font strategy and Core Web Vitals review.
- SEO metadata/canonical/sitemap/robots/OG/local schema with verified data only.
- Forms validate on client and server, rate-limit abuse and capture consent before PII.
- Explicit loading/error/empty/offline/permission-denied/success states.
- Deterministic rules for business-critical operations; AI optional and permission-bounded.

## 8. Tests and acceptance

Run package install using existing lockfile, lint, typecheck, unit/integration tests, build, responsive visual review, console/network inspection, accessibility keyboard/contrast, link/metadata/image checks and synthetic-data leakage check. Record exact command, environment, output, commit and limitations. Do not claim pass without evidence.

## 9. Delivery report

Report objective, files changed, actual binaries copied and checksums, routes/UI implemented, exact tests and outcomes, screenshots/preview only if verified, known gaps, next smallest dependency-safe task, commit SHA and PR URL. Documentation/mockups are not implementation.

## 10. Execution order

1. Reconcile docs with owner decisions.
2. Ingest existing accepted assets and catalogue/checksum them.
3. Move admin preview to /admin.
4. Build public homepage from accepted assets and shared tokens.
5. Build service/about/gallery/contact templates.
6. Implement enquiry/booking only after backend, service catalogue and policies.
7. Implement backend/database/auth and workflows in dependency order.
8. QA, security, accessibility and deployment gates.
9. External providers last, with owner approval.


## Latest handoff update — 2026-12-18
Read `MUSE-START-HERE.md` first. Current documentation handoff branch is `docs/master-os-muse-execution-upgrade`. Before implementation, read and reconcile:
- `03-architecture/TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md`
- `05-business-domains/CRITICAL-WORKFLOW-STATE-MACHINES.md`
- `00-governance/OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md`
- `04-experience-design/ASSET-INGESTION-AND-PROVENANCE-RUNBOOK.md`
- Three-layer architecture, workflow registry, benchmark traceability, D01–D22 requirements master and delivery workstream model linked from README.

The stack document is a researched recommendation, not approval to install packages or purchase providers. The first implementation spike must validate PostgreSQL booking constraints, ORM migrations, auth/DAL, and PostgreSQL-backed background jobs with actual versions and CI. Do not adopt Prisma 8 release candidate, Redis, NestJS as a duplicate API server, microservices or an AI framework without an ADR and measured reason. Keep the system single-business, modular-monolith-first.


## Latest business-model and Muse execution instructions
The current branch is `docs/master-os-muse-execution-upgrade`. Read `01-product-blueprint/BUSINESS-MODEL-VALIDATION-AND-MVP-BOUNDARY.md` and `13-final-audit/MUSE-EXECUTION-QUEUE-AND-ACCEPTANCE.md` before implementation. Execute MQ-01…MQ-08 with the stated dependencies. Do not expand into multi-tenant SaaS, marketplace, medical/medspa, enterprise payroll or autonomous money movement. The technology guide is a recommendation and research record, not approval to install every library or purchase services.


## Implementation architecture and phase authority

Follow `MUSE-BUILD-ARCHITECTURE-AND-PHASE-PLAYBOOK.md` for the target architecture, module boundaries, data integrity rules, UI/UX rules, automation/AI architecture, resource skills, phased build order, common failure modes and definition of done. Follow `PRODUCTION-COMPLETION-MASTER-REGISTER.md` for the complete gap list and release gates. Do not treat this execution pack alone as sufficient technical detail, and do not produce another high-level plan instead of implementation.
