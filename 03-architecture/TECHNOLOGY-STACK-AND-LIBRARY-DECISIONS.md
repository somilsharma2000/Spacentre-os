# Technology Stack & Library Decisions — Black Scissor Spa OS

**Decision status:** Recommended baseline for a single-business production OS; final provider/account choices require owner approval. This is not a license to add every package listed here.
**Business constraint:** One spa, one authoritative database, one deployable modular monolith first. No multi-tenant SaaS, microservices, event-broker cluster or extra infrastructure without measured need.

## 1. Existing repository baseline (verified from package.json)
- Next.js 16.5.3; React 19.2; TypeScript 5.9.
- Node engine >=20.9.
- Scripts currently only dev/build/start/typecheck.
- No backend framework, database/ORM, auth library, UI library, validation, test framework, queue, telemetry or lockfile evidenced in package.json at audit time.
- Existing docs name NestJS/PostgreSQL/Prisma as candidates, not implemented decisions.

Keep the existing Next.js foundation. Do not upgrade or replace the framework during the first vertical slice unless a reproducible blocker and ADR justify it. Recheck supported Node/Next versions and security advisories immediately before implementation.

## 2. Recommended target architecture

**Modular monolith, TypeScript, PostgreSQL, server-side domain services.**
- Next.js App Router: public website, authenticated admin/staff surfaces and server-rendered presentation.
- Domain/application layer: explicit commands/queries and business services; modules own rules.
- PostgreSQL: sole transactional source of truth.
- Worker process: durable background work (reminders, email/WhatsApp adapters, exports, reconciliation) separated from request lifecycle.
- Object storage: approved media/assets and generated documents; database stores metadata and access policy.
- Provider adapters: payment, email, SMS/WhatsApp, Google/Meta only after owner approval and eligibility checks.
- AI: optional read-only intelligence and draft layer over authorized domain APIs; no arbitrary SQL or direct table writes.

Do not add NestJS as a second server framework by default. Next.js Route Handlers + domain services are sufficient for the first single-business vertical slice. Reconsider NestJS only if a separately deployed API/worker boundary, independent team ownership, or non-web clients create a demonstrated need. Avoid duplicate DTOs, auth and dependency injection containers.

## 3. Database and ORM decision

**PostgreSQL: recommended / preferred.** Required for relational constraints, atomic transactions, row locking, exclusion constraints and auditable ledgers. Keep all money in integer minor units or exact decimal; never binary floating point.

**ORM: select one, never two in normal application code.**
- Preferred shortlist: Prisma ORM stable major (currently Prisma 7 line) for typed TypeScript data access, migration workflow and team maintainability.
- Alternative: Drizzle if the team has strong SQL-first expertise and wants schema/query code close to SQL.
- Do not adopt Prisma ORM 8 release candidate for production until final stable release and migration path are confirmed.
- Booking conflict prevention, partial indexes, exclusion constraints, ledger integrity and advanced queries may require reviewed SQL migrations/raw SQL even when an ORM is used. ORM convenience must not replace database invariants.
- Before lock-in, build a 1-day spike: booking/resource overlap constraint, transaction rollback, idempotent payment record, migration review, connection pooling and type generation. Record measured developer experience and query plans.

Prisma vs Drizzle official comparison describes different trade-offs; decide from the actual booking/ledger spike, not popularity. Do not run Prisma and Drizzle together as competing sources of schema truth.

## 4. Booking integrity design

Model resources explicitly: staff, rooms, equipment, service-required skills, service duration and buffers. A booking allocation is not merely a time slot in a calendar UI.

- Store appointment instants in UTC and business timezone as an IANA zone.
- Persist requested local time/zone context where audit or DST ambiguity requires it.
- Use PostgreSQL transactions plus database-level conflict constraints. Evaluate range types + GiST exclusion constraints for no-overlap allocation; define resource key and status predicate carefully.
- Include service setup/cleanup buffers and resource compatibility.
- Handle holds with expiry and a safe reservation lifecycle; expired holds must not block indefinitely.
- Run race tests with concurrent connections against real PostgreSQL. In-memory mocks are insufficient.
- The UI availability result is advisory; final allocation is revalidated atomically at commit.

## 5. Background jobs and automation

**Recommended initial choice: pg-boss on the same PostgreSQL instance**, after a short integration/operational spike.
Reason: the business is single-location/single-business and does not yet justify a separately operated Redis cluster. pg-boss is PostgreSQL-backed and documents retries, scheduling, deduplication, dead-letter behavior and transactional job enqueue. Verify exact installed version, Node compatibility, licensing, maintenance and hosting connection limits before adoption.

Alternative: BullMQ + Redis only if measured throughput, queue features or worker isolation justify Redis operations and cost. Do not add both. Keep application code behind a queue adapter.

Regardless of queue library:
- Persist domain change + outbox event in the same transaction.
- Enqueue/dispatch from outbox; consumers are idempotent.
- At-least-once delivery is assumed; duplicate execution must be harmless.
- Provider calls happen outside long DB transactions.
- Unknown payment/publish outcomes are reconciled before retry.
- DLQ, replay permission, retry cap, alert and operator runbook are mandatory.
- AI is never required for reminders, booking or checkout.

## 6. Authentication and authorization

Use a maintained authentication library; do not hand-roll password/session cryptography.
- Evaluate Better Auth and Auth.js against current Next.js 16 compatibility, database adapter, email/OTP, MFA, session revocation, audit hooks, maintenance and licensing. Choose one through a proof-of-concept.
- Owner/admin require MFA before production. Secure recovery must not be weaker than login.
- Central server-side Data Access Layer (DAL) enforces permission and object-level scope. Every Server Action, Route Handler and data query must call it.
- RBAC plus explicit action permissions (view/create/edit/approve/refund/export/delete/configure); role labels alone are insufficient.
- Deny by default. UI visibility is convenience, never security.
- Staff access limited to assigned work and minimum necessary customer details.
- Private Owner Personal Assistant context is separate from staff/customer data and inaccessible to other roles by default.
- Test direct API/Server Action calls, IDOR, role escalation, stale sessions, CSRF and permission changes.
- Cache only data with a defined audience; never share personalized data in public/shared caches.

## 7. Validation, forms and API contracts
- Zod for shared runtime schemas and input validation at trust boundaries.
- React Hook Form + Zod resolver for complex client forms; native HTML + Server Actions for simple progressive forms. Do not install multiple form state libraries without a measured need.
- OpenAPI generated/maintained from actual server contracts; version API paths and error codes.
- Validate server-side regardless of client validation.
- DTO allowlists; reject unknown or privileged fields; bounded pagination; rate limits on public forms/auth/exports.
- Consider TanStack Query only for client-side server state that genuinely needs polling/cache/invalidation. Prefer Server Components and server actions for straightforward read/write flows; avoid duplicating server state in two caches.

## 8. UI and design system
- Use existing design direction and evaluate shadcn/ui + Radix primitives as copy-in components, not a locked hosted UI framework. Ensure components match the premium brand and operational UX; no generic dashboard skin.
- Tailwind CSS only if the repository already adopts it or a reviewed ADR adds it; verify current dependencies before assuming it exists.
- Use lucide-react for consistent icons if needed; never use emoji as primary product icons.
- Use a single date/time library only if native Intl/Temporal support does not meet needs. Evaluate date-fns or Day.js; timezone handling must be explicit and tested. Do not use local machine timezone as business timezone.
- Use image optimization via Next/Image; store original approved assets unchanged and generate derivatives.

## 9. Testing, accessibility and quality libraries
Recommended minimum:
- Vitest for unit/domain tests.
- Testing Library for component interaction where appropriate.
- Playwright for browser E2E across Chromium, Firefox and WebKit; real critical journey coverage.
- @axe-core/playwright for automated accessibility checks plus manual keyboard/screen-reader testing.
- Testcontainers or isolated disposable PostgreSQL service in CI for integration/concurrency tests; never mock away database constraints in critical booking tests.
- k6 for load/performance tests with recorded dataset and workload.
- npm audit/dependency review plus a maintained secret scanner and SAST; choose tooling and pin versions in CI.
- Lighthouse CI for lab performance; field Core Web Vitals later when real traffic exists.
- Contract tests for webhook/provider adapters and OpenAPI compatibility.

Next.js documentation notes Vitest does not currently cover async Server Components well; use Playwright E2E for those flows. Automated accessibility tools catch only a subset of issues.

## 10. Observability and security
- Structured redacted logs with request/correlation ID, actor, workflow and result; never log secrets, full payment data or unnecessary sensitive notes.
- OpenTelemetry-compatible traces/metrics; choose an exporter/backend after budget and hosting decision.
- Sentry (or equivalent) for error reporting only after data scrubbing, PII filtering, access control, retention and region are reviewed.
- Health endpoints distinguish liveness/readiness/dependency health. Alert on queue age, failed jobs, webhook lag, payment exceptions, backup age and auth/security anomalies.
- Use secret manager/environment variables; rotate credentials; no secrets in public repo or client bundle.
- Dependabot/Renovate may open update PRs; automatic merges disabled for critical dependencies until tests/review pass.

## 11. Explicitly defer / do not add now
- Microservices, Kubernetes, Kafka, service mesh, multi-tenant abstractions and distributed cache.
- Redis unless queue/load spike justifies it.
- Vector database until retrieval quality/scale requires it; begin with governed relational/full-text knowledge sources.
- Separate NestJS API unless an independently deployed backend is justified.
- Multiple ORMs, multiple form libraries, multiple date libraries, duplicate state managers.
- AI agent frameworks before deterministic workflows, auth and audit are proven.
- Paid analytics/CRM/marketing subscriptions before provider requirements and budget are approved.
- Auto-posting, ad-spend automation, autonomous refunds, treatment suitability or payroll decisions.

## 12. Technology adoption gate
Before adding a dependency, record: exact problem, alternatives including no dependency, maintenance activity, supported Node/Next versions, security advisories, license, transitive dependencies, bundle/runtime impact, data access, deployment compatibility, operational cost, exit/migration plan and test evidence. Pin exact compatible versions in a committed lockfile. Re-run security and compatibility checks on upgrades.

## 13. Research references
- Next.js Authentication Guide: https://nextjs.org/docs/app/guides/authentication
- Next.js Security Cheat Sheet (OWASP): https://cheatsheetseries.owasp.org/cheatsheets/Nextjs_Security_Cheat_Sheet.html
- Next.js Testing Guide: https://nextjs.org/docs/app/guides/testing
- Next.js Production Checklist: https://nextjs.org/docs/app/guides/production-checklist
- PostgreSQL Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- PostgreSQL Transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html
- Prisma ORM docs / v7 vs Drizzle: https://www.prisma.io/docs/orm and https://www.prisma.io/docs/orm/v7/more/comparisons/prisma-and-drizzle
- pg-boss: https://pgboss.io/introduction
- Drizzle migrations: https://orm.drizzle.team/docs/migrations
- Playwright accessibility: https://playwright.dev/docs/accessibility-testing
- Next.js instrumentation: https://nextjs.org/docs/app/guides/instrumentation

These links are research inputs, not endorsements or proof of compatibility. Re-check release channels, advisories, licensing and current docs at implementation time.


## 14. Security and release-channel recheck — 2026-12-18
- Repository package.json pins Next.js `16.5.3`. A December 15, 2026 security advisory reported fixes for the listed Next.js 16 vulnerabilities from `16.5.2` onward; the currently pinned `16.5.3` is above that fixed floor. This is a version comparison only, not a full dependency audit or proof that the app is secure. Recheck the official Next.js security advisories and package lock at implementation/release.
- If deployed on Netlify, also verify the Next.js adapter version; the cited advisory notes a separate adapter fix. Hosting provider is not yet selected, so do not assume Netlify.
- Prisma ORM 8 remains a release candidate in the current official release-status page; Prisma 7 is still maintained. Keep the production recommendation on Prisma 7 unless a later stable Prisma 8 release is verified and a migration spike justifies it.
- Existing package.json has no lockfile at audit time. Generate a genuine lockfile using the chosen package manager, commit it, and use deterministic CI install (`npm ci` only if npm is chosen). Do not fabricate lockfile content.
- Next.js 16 authentication documentation recommends using a maintained auth library and centralizing secure authorization near data access. Follow this rather than hand-rolling session cryptography or relying on route/UI guards.

Sources:
- Next.js security update summary (Dec 15, 2026): https://www.netlify.com/changelog/2026-12-15-nextjs-security-vulnerabilities/
- Prisma ORM release status: https://www.prisma.io/docs/orm/release-status
- Next.js authentication guide: https://nextjs.org/docs/app/guides/authentication
