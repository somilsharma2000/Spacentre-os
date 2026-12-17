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

## 10. Owner-efficiency and product innovation layer

The OS must reduce owner effort, not merely digitize paper processes. New ideas are evaluated as capabilities inside the existing product domains; they must not create disconnected mini-products or duplicate navigation.

### Five product-value lenses
1. **Time saved:** remove repeated entry, chasing, reconciliation and manual handoffs.
2. **Subscription and tool consolidation:** provide useful in-OS workflows where commercially and technically viable; do not promise that every external subscription can be eliminated.
3. **Ease of use:** role-specific, low-training workflows with sensible defaults and bulk/contextual actions.
4. **Business impact:** measurable effect on conversion, repeat visits, utilization, leakage, cost or customer experience.
5. **Feasibility and trust:** legal/provider capability, cost, privacy, reliability, human approval and support burden must be assessed before commitment.

### Integrated capability upgrades
- **Owner Command Center:** daily briefing, exceptions, pending approvals, revenue/occupancy indicators, follow-ups and prioritized recommended actions.
- **Customer retention:** consent-aware segments, rebooking suggestions, package/membership expiry, birthday/occasion workflows where data is voluntarily supplied, and suppression controls.
- **Smart resource allocation:** recommend staff/room/equipment slots using service requirements, skills, shifts, buffers and live availability; booking integrity remains deterministic.
- **Growth Studio:** social content calendar, campaign briefs, captions, creative requests, approval, scheduling and per-channel analytics within Growth. Publishing depends on approved provider access.
- **Inventory and procurement assistant:** consumption visibility, low-stock prediction, supplier/PO drafts and approval thresholds; no unapproved purchases.
- **Profit-leakage controls:** flag unpaid balances, unusual discounts, reconciliation differences, stock variances and commission exceptions using traceable rules.
- **Customer self-service:** booking, reschedule/cancel within policy, package balance, receipts and feedback, with identity and authorization controls.
- **Operations task orchestration:** opening/closing, room turnover, cleaning, equipment checks and staff task completion embedded in Operations.

These are product requirements to specify and validate, not claims of implementation. Prioritize core booking, checkout, privacy and daily operations before advanced recommendations or autonomous execution.

## 11. Brand and interface quality

The product's brand identity and UI/UX must be designed from the foundation, not improvised screen by screen. Logo direction, brand palette, typography, visual language, component rules and responsive prototypes are specified in `04-experience-design/BRAND-AND-DESIGN-SYSTEM.md`. Owner approval is required before final identity assets are treated as approved. The spa's customer-facing brand and internal admin interface should share a coherent identity while optimizing for different user tasks.


## 12. Owner-provided business identity source

A signboard photograph supplied by the owner contains the following readable address transcription:

**Black Scissor Spa:** 2nd Floor, Plot No. 37, Shri Ram Colony, Opp. Sector 2, Vidhyadhar Nagar, Sikar Road, Jaipur, Rajasthan, India.

The lower white signboard line also displays **0141-2236455** and **9664332173**. The numbers **7340102305** and **9137771777** appear on a separate upper yellow sign and must not be attributed to Black Scissor Spa without evidence.

**Verification state:** Owner-provided image transcription; exact map pin, postal code, entrance, operating hours, phone ownership and current validity still require confirmation. Public website/local SEO must not imply map verification. Keep source image reference and owner confirmation in the business evidence register when available.
