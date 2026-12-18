# Black Scissor Spa OS — Three-Layer Experience Architecture

Scope: one business, Black Scissor Spa. Layers are not separate businesses or delivery phases. Status: experience architecture baseline; high-fidelity UI and usability evidence remain pending.

## Principles
One OS, one authoritative data model, role-appropriate surfaces. Public customer experience and authenticated staff/admin experience have distinct security boundaries. Show each role only what it needs. Every screen defines loading, empty, success, error, offline, disabled and permission-denied states as applicable. Mobile-first for reception/staff; owner/manager supported on laptop and mobile. No dead controls, fabricated KPIs or false connected states. WCAG 2.2 AA is a target, not an achieved certification.

## Layer ownership
### Operations
Today; Customers & CRM; Leads & Reception; Services & Pricing; Calendar & Bookings; Staff & Workforce; Rooms & Equipment; Front Desk/Check-in; Service Sessions; POS/Invoices/Payments; Finance/Expenses/Reconciliation; Packages/Memberships/Gift Cards; Inventory/Suppliers/POs; Hygiene/Maintenance/Tasks.

### Growth
Website & Content; SEO/Local Presence; Growth Studio/Campaigns; Social Media Studio; Calls/WhatsApp/Inbox; Lead Pipeline; Offers/Referrals; Reviews/Reputation; Customer Journey/Retention.

### Intelligence
Owner Daily Briefing; Analytics/Reports; Forecasting/Capacity; Revenue/Utilization/Retention insights; Leakage/Anomaly Detection; role-filtered AI Copilot; private Owner Personal Assistant; Continuous Improvement.

### Shared Administration (cross-cutting control plane)
Business profile, roles/permissions, policies, integrations, audit logs, privacy requests, security, backups, feature flags and system health. Not a fourth product layer.

## Role-based experience matrix
| Role | Default landing | Main tasks | Restricted |
|---|---|---|---|
| Owner | Owner Command Center | Approvals, finance, risks, access, decisions | Secrets/raw credentials not displayed |
| Spa Manager | Today/Operations | Schedule, staff, rooms, service recovery, stock, close | Owner-only approvals/private assistant scope |
| Reception | Front Desk Today | Enquiries, lookup, booking, check-in/out, follow-up | Payroll, unrestricted finance, secrets |
| Therapist/Staff | My Day | Assigned appointments, room readiness, service checklist, usage | Other customers, finance, unrelated staff records |
| Marketing | Growth Studio | Content, campaigns, leads, reputation | Sensitive customer notes, payroll, refunds |
| Finance/Accountant | Finance | Invoices, expenses, reconciliation, exports | Treatment notes and unrelated customer data |
| Customer | Public site/My Booking | Browse verified services, enquire, manage own booking | All other records |
| Technical Admin | System Health | Deploy, monitor, backup, integration health | Business actions unless separately granted |

These are role archetypes, not evidence of current hires. Owner must confirm staffing and role assignment.

## Key journeys
1. Customer discovery → verified service page → enquiry/booking request → consent/contact validation → availability → pending/confirmed status → reminder → arrival.
2. Reception → customer lookup → availability across staff/room/equipment → confirmation → check-in → service → checkout/payment → reconciliation → feedback.
3. Owner daily control → bookings/capacity → revenue/reconciliation → staff/room exceptions → stock risks → complaints → approvals → assigned actions.
4. Campaign → audience → consent/suppression preview → content approval → dispatch → channel outcomes → lead attribution → conversion/retention.
5. Staff day → shift → assigned schedule → room/equipment checklist → service → consumable usage → incident/escalation → shift close.

## Screen contract
Every screen maps to role, layer, route, task/outcome, entry/exit, source-of-truth data and freshness, actions/API/permission/audit event, validation/state transitions, destructive confirmation, empty/error/offline states, responsive layout, accessibility, privacy-safe analytics, tests, owner acceptance and evidence.

Canonical existing screen IDs from `ADMIN-PANEL-SCREEN-SPECIFICATION.md` are S01–S22. Preserve these IDs; do not introduce a parallel SCR namespace.

| Existing ID | Canonical screen | Layer / role emphasis |
|---|---|---|
| S01 | Command Center | Intelligence / Owner |
| S02 | Booking Calendar | Operations / Owner, Manager, Reception |
| S03 | Quick Booking / Booking Detail | Operations / Reception, Customer |
| S04 | Customer 360 | Operations / Reception, Manager |
| S05 | Leads & Reception Inbox | Growth / Reception |
| S06 | Services & Pricing | Operations / Owner, Manager |
| S07 | Staff & Shifts | Operations / Manager |
| S08 | Rooms, Equipment & Facilities | Operations / Manager, Staff |
| S09 | Service Delivery / Front Desk | Operations / Reception, Therapist |
| S10 | POS & Checkout | Operations / Reception |
| S11 | Finance & Reconciliation | Operations / Owner, Finance |
| S12 | Inventory & Procurement | Operations / Manager, Staff |
| S13 | Packages, Memberships & Loyalty | Operations / Owner, Reception |
| S14 | Growth Studio | Growth / Marketing, Owner |
| S15 | Customer Success & Reputation | Growth / Manager, Reception |
| S16 | Website & Booking Experience | Growth / Marketing, Customer |
| S17 | Reports & Analytics | Intelligence / Owner, Manager |
| S18 | Automation Centre | Shared control / Owner, Manager |
| S19 | Integrations Hub | Shared Administration / Owner, Technical Admin |
| S20 | Users, Roles & Administration | Shared Administration / Owner, Technical Admin |
| S21 | AI Copilot | Intelligence / authorized roles |
| S22 | Owner Personal Assistant (private) | Intelligence / Owner only |

Public customer routes (home, services, about, gallery, contact, enquiry/booking, privacy/terms) are separately mapped in the public website specification; the 22 admin screens do not replace the public sitemap.

## Experience quality
- Conduct task-based usability tests with owner, manager, receptionist and staff; personas remain hypotheses until validated.
- Proposed target: ≥90% critical-task completion and zero critical errors in moderated testing. Record sample, scripts, environment and results; this is not a current result.
- Test 360/390/430px, tablet, 1366px and 1920px; keyboard-only, focus, screen reader, 200% zoom, reduced motion and contrast.
- Measure completion, time-on-task, error/recovery, training time, support requests and abandonment.
- Public site is premium/editorial; admin is calm/efficient. Use exact approved B3 artwork unchanged, canonical palette/fonts. Generated photos are illustrative only. Verify every public business fact.

## Handoff
For each screen family deliver route map, responsive screenshots, component inventory, tokens, interaction/state spec, accessibility report, test mapping, known gaps and commit evidence. A static mockup is not a functional screen.
