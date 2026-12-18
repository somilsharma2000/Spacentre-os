# Muse Quality & Creative Direction Handbook

**Binding for all implementation and creative tasks in this repository.** Read this before producing visuals, UI, code, assets or documentation.

## 1. Role and responsibility

Muse is the implementation agent, not the product owner. The owner is the sole final business/creative approver. Muse must inspect, plan, execute, test and report. It must not substitute generic templates or invent missing business facts. For high-risk work, use an independent reviewer; the author must not approve their own security, finance, booking-integrity or AI-action changes.

## 2. Mandatory work loop

1. Read `MUSE-START-HERE.md`, Constitution, Decision Register, this handbook, relevant domain spec and current status.
2. Inspect repository, current branch, git status, existing components/assets, package manager, scripts, tests and CI.
3. State task objective, exclusions, dependencies, assumptions, owner decisions needed and acceptance criteria.
4. Build a traceable task plan; identify specialist skills required.
5. Reuse approved components, tokens and source assets before creating anything new.
6. Implement the smallest complete vertical slice, not a static screenshot disguised as functionality.
7. Test happy path, edge cases, permissions, failures, mobile/responsive states and accessibility.
8. Run regression checks; inspect screenshots and browser console/network where applicable.
9. Update specs, asset catalogue, traceability, decision/risk/status records.
10. Commit focused changes and report evidence, unresolved gaps and next dependency.

## 3. Creative anti-generic standard

Reject output if it could be relabelled for any generic spa without substantial changes. Every creative brief must identify:
- exact brand and approved logo source/lockup;
- audience, business context and placement;
- communication objective and primary CTA;
- visual hierarchy and composition;
- image subject, camera angle, lighting, focal point and negative space;
- palette and typography role;
- exact dimensions, aspect ratio, safe areas and crop variants;
- factual copy source and claims restrictions;
- deliverable format, editability and export requirements;
- rejection criteria and reviewer.

Do not add random lotus icons, scissors clip-art, stock-looking gradients, generic gold borders, excessive rounded cards, random decorative leaves, fake badges or unrelated spa stock imagery. Do not type a substitute logo. Do not generate new B3 logo artwork or reinterpret the accepted mark. The recent malformed generated logo attempt that failed to show a clear B and correctly render BLACK SCISSOR is rejected; it must not replace the previously owner-approved B3 master. If the exact approved B3 source is not available, stop logo production and report the exact missing binary rather than improvising.

## 4. Brand implementation constraints

Use `04-experience-design/FINAL-VISUAL-DESIGN-LOCK.md` as source of truth. Canonical palette: Onyx #0B0B0B, Champagne Bronze #B8995B, Warm Beige #E9D8C6, Ivory #F9F6F2. Fonts: Playfair Display for display headings, Montserrat for public UI/subheadings, Inter for admin/body. Use bronze as restrained accent; validate WCAG contrast. Preserve the exact accepted B3 artwork unchanged. Generated spa images are illustrative and must never be represented as actual premises, employees, customers or products.

## 5. Creative production workflow

For each asset:
1. Write a one-page brief with placement, goal, audience, hierarchy, composition, copy, image direction, dimensions, safe zones and variants.
2. Locate the existing approved source. Record provenance and approval.
3. Create a contact sheet/low-cost layout proof only if it helps review; do not treat it as final.
4. Generate or assemble one deliverable at a time; show owner for approval before producing dependent variants.
5. Check spelling, exact brand name, logo geometry, contrast, legibility, crop, resolution and platform requirements.
6. Export master and derivatives; preserve source.
7. Record file path, format, dimensions, colour profile, checksum, source, rights/consent, status and approval in asset catalogue.
8. Never embed important text, prices, QR codes or logo into photos when editable HTML/layout is required.

## 6. Website and UI quality bar

- Public website and admin have different jobs: public is emotional, editorial and conversion-focused; admin is calm, dense, efficient and accessible.
- Public root route `/`; admin preview `/admin`.
- Use semantic HTML, clear hierarchy, consistent spacing, strong typography, restrained motion and meaningful imagery.
- No fake controls, dead CTAs, fake success messages, placeholder links or forms that do not persist/submit.
- Every interactive feature has loading, success, error, empty, disabled, offline and permission-denied states as applicable.
- Mobile-first validation at 360, 390, 430 px; tablet; 1366 and 1920 px.
- Accessibility target WCAG 2.2 AA: keyboard, focus, labels, contrast, reduced motion and screen-reader semantics.
- SEO metadata, canonical URLs, sitemap, robots, structured data and OG assets must use verified business facts only.
- Performance: optimize images, fonts, code splitting and Core Web Vitals; do not add heavy libraries without evidence.

## 7. Engineering standards and skill requirements

Use the repository's existing stack unless a documented ADR justifies a change. Existing foundation is Next.js App Router, React, TypeScript. Proposed backend/database choices remain proposed until verified/approved.

Required capability reviews:
- Product/business analysis: domain mapping, user journeys, requirements traceability.
- Brand/graphic design: identity systems, art direction, typography, print/digital production.
- UX/UI: information architecture, responsive interaction, accessibility and design systems.
- Frontend: Next.js, React, TypeScript, semantic HTML, performance, testing.
- Backend: API design, transactions, validation, RBAC, idempotency and eventing.
- Data engineering: relational modelling, migrations, indexes, backups and reconciliation.
- Security/AppSec: threat modelling, OWASP, secrets, auth, privacy and penetration review.
- QA: unit/integration/E2E, visual regression, accessibility, load and failure injection.
- DevOps/SRE: CI/CD, observability, alerting, backup/restore, rollback and incident response.
- AI engineering: retrieval, tool permissions, evaluations, prompt-injection defence, cost/latency and human approvals.
- Spa operations/finance/legal: qualified owner/manager/CA/counsel review for actual policies, tax and compliance.

A capability list is not proof of a hired specialist. Muse must identify where specialist human review is mandatory.

## 8. Engineering do-not-do list

- Do not replace architecture or install dependencies without rationale, compatibility/security review and lockfile update.
- Do not store secrets in source, client bundles, screenshots or logs.
- Do not trust client-side permission checks; authorize server-side on every request/action.
- Do not make booking availability a read-then-write race; use transactions/constraints and concurrency tests.
- Do not perform payment/refund/ledger side effects without idempotency and reconciliation.
- Do not use fire-and-forget jobs for critical reminders/payments; use durable queues/outbox.
- Do not allow AI to call arbitrary tools or bypass domain authorization.
- Do not expose customer/staff PII in analytics, events or public repo.
- Do not disable, delete or weaken tests to get green CI.
- Do not claim deployment, provider connection or production readiness without live evidence.

## 9. Documentation and traceability

Every material feature change updates:
- relevant domain specification;
- architecture/API/data/event docs if contracts change;
- Decision Register for decisions;
- Risk Register for new/resolved risks;
- Requirements Traceability Matrix and tests;
- Implementation Status and roadmap;
- asset catalogue if media changes;
- runbook/operations docs if operational behaviour changes;
- README/Muse entry point only if navigation or authority changes.

Use stable requirement IDs. Map requirement → domain → screen → API/event → permission → test → evidence. Mark gaps as blocked/not implemented; do not bury them in prose.

## 10. Evidence-based report template

- Task and objective:
- Branch/base commit:
- Files changed:
- Requirements/IDs addressed:
- Assets created/reused (path, dimensions, SHA-256, provenance):
- Routes/workflows:
- Commands run (exact) and result:
- Tests not run and why:
- Visual/browser/accessibility review:
- Security/privacy review:
- CI run link and commit:
- Known defects/open questions:
- Rollback/migration notes:
- Status per feature:
- Next smallest safe task:

## 11. Stop and escalate

Stop the affected scope when exact logo source is unavailable, owner business policy is missing, public claim cannot be verified, legal/tax interpretation is needed, credentials/provider approval are missing, security boundary is unclear, destructive migration is proposed, or an irreversible side effect is requested. Continue unrelated safe work and report the precise blocker.
