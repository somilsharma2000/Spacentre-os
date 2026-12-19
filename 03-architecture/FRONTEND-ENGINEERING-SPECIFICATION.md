# Frontend Engineering & Experience Implementation Specification

**Status:** Target engineering specification; existing app is a preview shell, not a completed frontend.  
**Framework:** Current Next.js/React/TypeScript baseline must be re-audited before implementation; do not upgrade or add dependencies without a decision record.

## 1. Applications and surfaces
- Admin OS: authenticated staff/owner workspace; responsive desktop/tablet/mobile.
- Public website: SEO-first server-rendered pages and booking experience.
- Customer self-service: secure booking management, consent, package balance and receipts.
- Staff mobile surface: My Day, schedule, task/SOP, room readiness.
All surfaces use shared design tokens and API contracts, but have distinct navigation, permission and content models.

## 2. Frontend architecture
- Route groups by surface and authorization boundary.
- Feature/domain modules with colocated components, schemas, hooks, API clients and tests.
- Shared design system package only when justified by actual reuse.
- Server components for static/SEO content; client components only for interactions/state that require them.
- Typed API client generated/validated from OpenAPI; no ad-hoc fetch duplication.
- Form schemas validated on client for usability and always revalidated on server.
- Query cache only for server state; local state for transient UI; no duplicated source-of-truth business state.
- Error boundaries, not-found, loading and unauthorized routes.
- Feature flags for staged release; never hide incomplete functionality behind a misleading active UI.
- Accessibility semantics, keyboard behavior, focus management and reduced motion built into primitives.

## 3. Design system
Tokens: brand black, champagne bronze, warm ivory, neutrals, semantic statuses, type scale, spacing, radii, shadows, focus, motion, breakpoints and chart palette. Exact values must be sampled/approved; no arbitrary hardcoded per-page values.
Components: buttons, links, form fields, combobox, date/time, dialog/drawer, tabs, menu, table, calendar, timeline, cards, status, chart, toast, skeleton, empty/error, confirmation, upload, pagination and filter.
Each component documents keyboard behavior, accessible name, validation, loading, disabled and error states. Use licensed fonts with required script coverage.

## 4. UI data and security rules
- Treat browser input as untrusted; server owns validation and authorization.
- UI visibility is not authorization; APIs enforce role and object access.
- Never store secrets or sensitive tokens in localStorage/sessionStorage.
- Do not place PII or private data in query strings, analytics or logs.
- Use CSRF protections for cookie-authenticated mutations, secure cookies and appropriate same-site policy.
- Sanitize rich text and safely render user-generated reviews/messages.
- Optimistic UI only for reversible low-risk actions; financial/booking states wait for canonical server response.
- Payment result "unknown" must show pending/reconcile, not success/failure guess.

## 5. Frontend performance and reliability
- Image optimization, responsive sizes, lazy loading below fold, font subset/preload strategy, route-level code splitting and bundle budget.
- Avoid layout shift; reserve image/media dimensions.
- Loading states only during real requests; cancel stale requests; prevent duplicate submits.
- Offline mode only for explicitly supported read-only or queued-safe tasks; show sync state and conflict recovery.
- Monitor field Core Web Vitals after real traffic; Lighthouse is lab evidence, not field proof.

## 6. Frontend test plan
- Unit/component tests; API contract tests; Playwright E2E for critical journeys.
- Visual regression for role/viewport states with synthetic fixtures.
- Keyboard-only, screen reader, zoom 200%, contrast, reduced motion and mobile touch tests.
- Permission/IDOR tests at API level, not merely hidden buttons.
- Network failure, slow request, duplicate submit, stale data, expired session and partial-success tests.
- Browser matrix based on actual user devices; confirm front desk device and staff phones during discovery.

## 7. Frontend acceptance gates
No page is complete without a real API-backed journey, server-side permission enforcement, validation, all relevant interaction states, responsive/accessibility review, error recovery and evidence. Placeholder screens must remain explicitly marked NOT IMPLEMENTED.
