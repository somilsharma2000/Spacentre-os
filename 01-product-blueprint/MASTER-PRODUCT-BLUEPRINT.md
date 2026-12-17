# Master Product Blueprint — Black Scissor Spa OS

**Version:** 0.1 baseline  
**Status:** Product definition in progress; not an implementation specification signed off by the owner.

## 1. Product thesis
One coherent operating system connecting discovery → enquiry → lead → customer → booking → resource allocation → check-in → service → checkout/payment → feedback/review → rebooking/retention/referral. All modules must share consistent customer, appointment, service, staff, resource and financial records.

## 2. Outcomes
- Reduce missed enquiries, no-shows, booking conflicts and manual handoffs.
- Improve room/staff utilization and front-desk speed.
- Give the owner a trustworthy view of revenue, outstanding balances, customer retention and operating health.
- Improve repeat visits, packages/memberships and review generation with consent-aware communication.
- Run marketing and social publishing with traceable attribution.
- Use AI to research, draft, explain and execute only authorized actions.

## 3. Product domains
1. Owner Command Center
2. Customer & CRM
3. Booking & Front Desk
4. Services, Pricing & Resources
5. Operations & Workforce
6. POS, Payments & Finance
7. Packages, Memberships & Loyalty
8. Inventory & Procurement
9. Growth & Marketing
10. Unified Inbox & Communications
11. Website, CMS & Digital Presence
12. Customer Experience & Reputation
13. Intelligence, Reports & Forecasting
14. Automations & Workflow Control
15. AI Copilot & Activity Control
16. Administration, Integrations & Security

These are capability domains, not a requirement for 16 top-level navigation items.

## 4. Primary journey
Discovery (search/social/referral) → enquiry → lead qualification → customer identity → booking → availability validation → deposit/payment (if required) → confirmation → reminders → check-in → service delivery → checkout → payment settlement/reconciliation → feedback → review invitation → rebooking/retention.

Every transition needs a defined actor, permission, validation, audit event, failure state and recovery path.

## 5. Core records
Business, location, user, role, permission, customer, consent, lead, source, service, price version, staff, skill, shift, leave, room, equipment, resource block, appointment, appointment item, booking hold, payment, refund, ledger entry, invoice, package, entitlement, membership, redemption, product, stock movement, supplier, purchase order, campaign, content asset, post, channel account, conversation, message, review, automation, approval, AI action, audit event, integration connection, webhook event.

## 6. Experience principles
- Calm, premium, responsive, accessible interface.
- Role-specific home screens; daily tasks first, advanced controls second.
- Global search and command palette; contextual Copilot.
- Every screen has loading, empty, error, permission-denied and partial-success states.
- No fake charts, fake connected statuses, dead controls or hidden destructive actions.
- Tablet/front-desk workflows must be fast and keyboard/touch friendly.

## 7. AI boundaries
Copilot can read authorized data, research, analyze, draft, prepare reports and propose workflows. Execution requires server-side permission checks. Publishing, discounts, refunds, price changes, paid campaigns, financial adjustments, permission changes and deletion require explicit approval by an authorized person. AI never diagnoses, promises availability/prices or changes source-of-truth financial records without approved deterministic workflows.

## 8. MVP candidate (subject to discovery)
- Admin authentication, roles and audit log.
- Services/prices, staff/skills/shifts, rooms/resources.
- Customer CRM and lead capture.
- Booking engine, front desk, check-in and appointment history.
- POS/payment recording and daily close/reconciliation.
- Basic website booking and transactional notifications.
- Owner dashboard with verified operational metrics.
- Integration framework and health status.
- Basic reports and human-approved AI summaries.

Growth automation, social publishing, advanced loyalty, voice receptionist, forecasting and autonomous workflows follow only after core data integrity and provider access are proven.

## 9. Not yet known
Actual service catalogue, pricing, business location, room/staff count, policies, operating hours, tax treatment, payment provider, social accounts, monthly budget, traffic and launch date. These are blockers for final scope, estimates and acceptance.
