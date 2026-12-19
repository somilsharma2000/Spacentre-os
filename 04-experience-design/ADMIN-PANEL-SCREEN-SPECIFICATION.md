# Admin Panel — Screen-by-Screen Product & Interaction Specification

**Product:** Black Scissor Spa OS (single-business internal operating system).  
**Design direction:** approved BS monogram; deep black, champagne bronze and warm ivory.  
**Status:** screen specification / prototype brief, not implemented screens.  
**Reference concept:** generated Command Center/dashboard concept in the earlier conversation showed a left navigation, KPI strip, today's appointments, revenue visual, exceptions/approvals, staff-room allocation, stock alerts, retention signals, quick actions and AI insights. All sample numbers in that image are synthetic and must not be copied as real metrics.

## 1. Product shell and navigation
- Persistent left rail on desktop; collapsible navigation on tablet; bottom/compact navigation for staff mobile where appropriate.
- Brand lockup at top; workspace role indicator; global search; notification centre; help; profile/session controls.
- Main navigation: Command Center; Bookings; Customers; Operations; Sales & Finance; Growth Studio; Inbox; Website; Reports & Analytics; Administration.
- Operations groups Staff & Shifts, Rooms & Equipment, Service Delivery, Tasks & SOPs, Inventory. Sales & Finance groups POS, Invoices, Payments, Expenses, Reconciliation. Administration groups Users & Roles, Business Settings, Audit Log, Integrations, Automation Controls.
- AI Copilot is contextual and permission-aware, not a universal unrestricted floating agent. Owner Personal Assistant is a separate private area visible only to owner.
- Every screen must respect role visibility, object-level server authorization, responsive behavior and accessible focus order.

## 2. Global page anatomy
Page header: title, concise purpose, breadcrumb, primary permitted action, contextual date/location filter. Content: status summary, search/filter, primary work area, contextual side panel. Footer/secondary area: audit/source/freshness where relevant. No decorative KPI without data provenance.

## 3. Role home screens
### Owner / Super Admin — Command Center
- Layout: top date range + business status; KPI row (bookings, net sales, occupancy, outstanding approvals) only when real data exists; left/main today's schedule and revenue trend; right exceptions/approvals, room/staff coverage, stock warnings; lower retention and customer case signals; quick actions.
- Each KPI shows definition, period, source and last refresh. If no data: neutral empty state, not zeros or fabricated figures.
- Actions: create booking, inspect schedule, review approval, open cash close, view issue. Owner-only private daily briefing links to Personal Assistant, never displayed to staff.
- States: no data; stale data; partial source outage; permission-limited; loading; error/retry.

### Manager — Operations Overview
- Coverage and capacity, today's appointments, late/absent staff, blocked rooms, turnover queue, unresolved incidents and tasks. No unrestricted owner-private or personal assistant content.

### Front Desk — Today Desk
- Timeline/queue with customer, service, appointment state, assigned staff/room and arrival status; quick customer search; quick booking; walk-in; check-in; checkout; callback queue.
- Optimize high-frequency tasks for tablet, large touch targets and keyboard support. No access to payroll, broad exports or private therapist notes.

### Therapist / Service Staff — My Day (mobile-first)
- Own shift, next appointments, service checklist, room readiness, breaks, assigned tasks and minimal customer instructions. No customer list export, payment card data, unrelated notes or other staff HR data.

### Finance — Close & Reconcile
- Payment totals by tender, invoice exceptions, refunds awaiting approval, settlement mismatches, expenses awaiting evidence and day-close checklist. Financial figures must reconcile to source records.

### Marketing — Growth Studio
- Calendar, approved assets, draft campaigns, consent-filtered audiences, approval queue, channel status and measured attribution. No publishing without required approval.

## 4. Screen specifications

### S01 Command Center
Widgets: verified KPI strip; today's appointments; revenue/booking trend; room utilization; staff coverage; approval inbox; exception queue; stock alerts; retention/case signals; system/provider health. Every widget can be hidden by role; every metric opens its source detail. Quick actions are permission gated.

### S02 Booking Calendar
Day/week views; staff/room lanes; status legend; capacity; filters; waitlist; unassigned queue. Appointment card shows customer-safe name, service, duration, status, staff/room and policy flags. Drag/drop must revalidate server-side and confirm conflicts. Provide list view for accessibility and mobile.

### S03 Quick Booking / Booking Detail
Step flow: customer lookup/create → service/version → date/time → eligible staff/resource → policy/deposit snapshot → consent/channel → confirmation. Show unavailable reason without leaking another customer's data. Detail timeline shows changes and actor. Reschedule/cancel uses current policy and historical snapshot.

### S04 Customer 360
Header identity + consent badges; contact channels; preferences; visit/booking timeline; packages/entitlements; feedback/cases; customer-visible notes vs restricted internal notes. Rebooking action. Data export/delete/correction requests are privacy-controlled and audited.

### S05 Leads & Reception Inbox
Unified channel queue; source, age, owner, status, callback SLA; conversation pane; customer matching; consent and channel eligibility; handoff/escalation. Show delivery state truthfully. No fake AI transcript/call summary.

### S06 Services & Pricing
Category list; service editor; inclusions, exclusions, duration, buffers, resources, skill requirements, add-ons, price/tax effective dates, customer copy and approval status. Version history. Publishing disabled until required owner approvals.

### S07 Staff & Shifts
Staff directory, role and skill matrix, credential expiry, roster, leave, attendance and training. Separate sensitive HR details from operational schedule. Shift changes create audit trail and booking conflict checks.

### S08 Rooms, Equipment & Facilities
Room lanes, capabilities, equipment, maintenance blocks, cleaning/turnover, inspections and utilization. Room count default remains unconfigured until verified; owner-reported three-room note is not a seeded live record.

### S09 Service Delivery / Front Desk
Arrival queue; check-in; consent; consultation readiness; staff handoff; service checklist; incident escalation; completion; aftercare delivery. Minimize sensitive fields and provide explicit customer consent.

### S10 POS & Checkout
Cart lines; service/product; discounts; taxes; deposit applied; split tender; payment attempts; invoice/receipt; refund request. Money shown with currency and rounding policy. Payment result can be pending/unknown; never assume success on timeout.

### S11 Finance & Reconciliation
Daily close; cash movements; provider settlements; bank match; expenses; tax period exports; refund approvals. Immutable transaction history, correction/reversal flow and source evidence.

### S12 Inventory & Procurement
Stock by item/location/lot; min/max thresholds; expiry; consumption/waste; stocktake; supplier; purchase request/order; receiving. Purchase actions gated by budget and approval. No stock editing by overwriting balances.

### S13 Packages, Memberships & Loyalty
Product catalogue, entitlement balance, redemption history, expiry, pause/cancel/refund, gift cards, loyalty ledger. Customer sees only their own current terms and balance.

### S14 Growth Studio
Campaign calendar; content brief; asset library; copy/creative variants; offers; approval; scheduling; publishing status; attribution. Every generated draft labeled draft; public publish is owner-approved.

### S15 Customer Success & Reputation
Feedback inbox; complaint severity; assigned owner; SLA; investigation; proposed resolution; approval; follow-up; genuine review links. Never fabricate ratings or suppress negative feedback.

### S16 Website & Booking Experience
CMS preview; service page; FAQs; SEO metadata; contact/location; booking CTA; analytics consent; domain status. Public publication blocked for unverified address, contact, hours, price or claims.

### S17 Reports & Analytics
Bookings, revenue, service mix, staff/room utilization, repeat rate, campaign attribution, customer cases and stock movement. Metric dictionary, source lineage, timezone, freshness and permission-filtered exports. Profit unavailable if cost data incomplete.

### S18 Automation Centre
Rule catalogue, trigger, conditions, action, channel, schedule, consent gate, approvals, execution history, retries, DLQ and global pause. Preview/test mode with synthetic records before activation.

### S19 Integrations Hub
Provider list, scopes, credential reference (never secret), connection status, last verified health, webhook errors, sync history and disconnect. "Connected" only after verified auth/scopes/health. Super Admin only.

### S20 Users, Roles & Administration
User lifecycle, role matrix, permission simulator, MFA/session controls, business settings, audit log, retention, data requests, feature flags and system status. Critical actions require re-authentication and reason.

### S21 AI Copilot
Question and answer with source citations, data period, freshness and permission boundary; draft actions separated from execution; explicit approval UI; tool/action history; model cost/latency; provider outage fallback. Never display personal assistant data.

### S22 Owner Personal Assistant (private)
Owner-only private task inbox, daily briefing, reminders, decision log, follow-up drafts and private notes. Distinct identity/scope/data partition and UI indicator. No staff/customer access; no sharing to business Copilot or exports by default.

## 5. Critical cross-screen interaction states
- Loading: skeleton only while request is active.
- Empty: explain what is missing and permitted next action; never fill with fabricated data.
- Error: plain-language cause, retry/manual fallback and correlation reference only in diagnostics.
- Offline/degraded: read-only cached safe data where explicitly supported; queue writes only with robust idempotency and conflict resolution.
- Permission denied: explain role limitation without exposing object existence.
- Conflict: show actionable alternatives, revalidate server-side.
- Partial success: list completed vs failed actions, never show blanket success.
- Unknown payment/provider result: reconcile before retrying a potentially duplicative financial command.
- Stale: show last-updated timestamp and disable decisions that require fresh data.

## 6. Design system and visual QA
- Tokens: sampled brand black/bronze/ivory, neutral surfaces, semantic status colours, typography, spacing, radii, focus ring, elevation, chart palette and motion.
- UI typography: licensed legible sans with Hindi/Devanagari coverage if Hindi UI is selected; display serif only for brand moments.
- WCAG 2.2 AA target; contrast tests; keyboard and screen reader; 200% zoom; reduced motion; touch target; responsive widths.
- Visual regression baselines for each role and viewport. Synthetic fixture watermark on every demo screen.
- No real customer information in screenshots or visual test fixtures.

## 7. Acceptance tests
For each screen test: role visibility; object-level access; keyboard/screen reader; mobile/tablet/desktop; loading/empty/error/stale/offline/partial success; no-data behavior; destructive confirmation; audit trail; source/freshness for metrics. Critical end-to-end journeys: enquiry→booking→arrival→service→checkout→reconciliation; staff absence→reallocation; room maintenance→availability recalculation; complaint→resolution; stock reorder→receipt; consent revoke→marketing suppression; AI draft→approval→audited action.

## 8. Delivery order
1. Design tokens + shell + roles + accessibility.
2. Command Center and Today Desk with truthful empty/demo states.
3. Calendar + quick booking + customer profile.
4. Staff/rooms/service delivery.
5. POS/finance/inventory.
6. Inbox/customer success/communications.
7. Website/Growth Studio/reports.
8. Admin/security/integrations/automation.
9. Copilot read-only; then Owner Personal Assistant private scope; then approval-gated drafts/actions.
