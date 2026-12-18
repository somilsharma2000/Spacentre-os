# Three-Layer Navigation & Information Architecture — Black Scissor Spa OS

Scope: Black Scissor Spa single-business OS. Product layers are not separate apps or businesses.

## Rules
One app shell, source-of-truth backend, customer identity and permission model. Layers organize work, not databases. Each module has one canonical owner; other layers link contextually without duplicating records. Every route/API declares server-side permissions. Hiding a menu item is not authorization. Public customer routes remain separate from authenticated staff/admin routes.

## Primary navigation
### Operations
Today; Customers; Leads & Reception; Services; Calendar & Bookings; Staff; Rooms & Equipment; Front Desk; Service Sessions; POS & Invoices; Finance; Packages & Memberships; Inventory & Suppliers; Hygiene & Maintenance.

### Growth
Website; Local SEO & Presence; Growth Studio; Social Media Studio; Campaigns & Offers; Inbox & Communications; Reviews & Reputation; Referrals & Retention.

### Intelligence
Owner Command Center; Daily Briefing; Analytics & Reports; Forecasts & Capacity; Alerts & Leakage; AI Copilot; private Owner Personal Assistant.

### Shared Administration (cross-cutting control plane)
Business Profile & Policies; Team & Roles; Integrations; Automation Controls; Audit & Privacy; Security & System Health; Backups & Recovery.

## Domain ownership map
| Domain | Canonical module | Layer |
|---|---|---|
| D01 Governance/config | Business Settings | Shared Administration |
| D02 Brand/website/presence | Website & Brand | Growth |
| D03 Customer identity/CRM/consent | Customers & CRM | Operations |
| D04 Leads/reception/calls/inbox | Leads & Reception | Growth |
| D05 Service catalogue/pricing/suitability | Services | Operations |
| D06 Booking/availability | Calendar & Bookings | Operations |
| D07 Staff/HR/workforce | Staff & Workforce | Operations |
| D08 Rooms/equipment/facilities/hygiene | Rooms & Facilities | Operations |
| D09 Front desk/check-in/service delivery | Front Desk & Sessions | Operations |
| D10 POS/billing/payments/refunds | POS & Payments | Operations |
| D11 Finance/ledger/expenses/tax/reconciliation | Finance | Operations |
| D12 Packages/memberships/gift cards/loyalty | Memberships & Loyalty | Operations |
| D13 Inventory/procurement/suppliers | Inventory & Procurement | Operations |
| D14 Marketing/Growth Studio/attribution | Growth Studio | Growth |
| D15 Customer Success/feedback/complaints/reputation | Customer Experience | Growth |
| D16 Communications/automation | Communications & Automation | Shared service |
| D17 Analytics/reporting/BI | Analytics & Reports | Intelligence |
| D18 AI Copilot/private Owner Assistant | AI & Owner Assistant | Intelligence |
| D19 Integrations/partners | Integrations Hub | Shared Administration |
| D20 Security/privacy/legal/compliance | Trust & Compliance | Shared Administration |
| D21 Cloud/DevOps/reliability/DR | Platform Operations | Shared Administration |
| D22 QA/monitoring/training/continuous improvement | Quality & Improvement | Shared control |

## Cross-layer data paths
- Growth enquiry → lead → customer/consent → booking → staff/room allocation → service → payment → ledger → feedback → retention.
- Services is authoritative for service/pricing; website and booking consume published versions; POS snapshots applied price/tax at sale.
- Booking is authoritative reservation state; external calendars are adapters, not competing truth.
- Provider payment status reconciles to internal ledger; callbacks require signature/idempotency.
- Inventory movement feeds finance; counts never overwrite movement history.
- Analytics displays source, formula, freshness and completeness.
- AI accesses permitted domain services and cannot bypass security/privacy controls.
- Automation triggers across layers but uses one central durable execution policy.

## Suggested route families (reconcile with current code before implementation)
Public: /, /services, /about, /gallery, /contact, /book, /privacy, /terms.
Authenticated: /app/today, /app/customers, /app/leads, /app/services, /app/bookings, /app/staff, /app/rooms, /app/front-desk, /app/sessions, /app/pos, /app/finance, /app/inventory, /app/growth, /app/reports, /app/ai, /app/settings.
Customer account: /my-booking and /my-booking/[reference], with strict ownership checks.
Current /admin preview remains preview until auth/backend exist; never expose real records.

## Validation
Reconcile every item with ADMIN-PANEL-SCREEN-SPECIFICATION.md and UX-AND-NAVIGATION-SPECIFICATION.md; preserve existing screen IDs; run role-based tasks for owner/manager/reception/staff/marketing/finance/customer; measure completion/time/errors; validate mobile, keyboard and screen-reader behavior. Do not show planned modules as available features.
