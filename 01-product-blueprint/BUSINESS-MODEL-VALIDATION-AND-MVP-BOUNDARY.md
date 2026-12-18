# Business Model Validation & MVP Boundary — Black Scissor Spa OS

**Owner's intended model:** One dedicated operating system for Black Scissor Spa, scoped to massage-spa operations only in Phase 1. This is not a SaaS product for other businesses, a marketplace, a franchise platform or a multi-tenant system in Phase 1.
**Owner-reported baseline:** 3 treatment rooms, 5 staff; service scope is massage-spa-only; exact massage modalities, durations, prices, contraindication handling and room requirements remain owner-approved configuration. Confirm before live configuration.
**Status:** Product direction baseline; detailed operations and service menu still need owner discovery.

## 1. Business lifecycle the OS must support

Attract → enquire → qualify → book → allocate staff/room/equipment → prepare → check in → deliver service → checkout/payment → reconcile → follow up → retain/rebook → measure/improve.

The product is successful when one small spa team can run the daily business without duplicate entry across disconnected apps, reduce missed enquiries/appointments, avoid resource clashes and payment/stock errors, and give the owner reliable visibility. The OS should reduce work, not create a second administrative job.

## 2. Product layers mapped to this business

### Operations — run today's spa
Customers and consent; service catalogue/pricing; availability/booking; staff/skills/shifts; rooms/equipment/cleaning; front desk; treatment/service sessions; POS/invoices/payments; daily close; expenses; inventory/procurement; packages/memberships only when owner confirms business rules.

### Growth — attract and retain guests
Public website; verified local presence; enquiry/lead inbox; calls/messages handoff; campaigns and social content approvals; honest reviews/feedback; referrals; rebooking and consent-aware follow-up.

### Intelligence — owner decisions
Daily briefing; booking/revenue/capacity reports; staff/resource utilization; stock and reconciliation exceptions; repeat-visit/retention; explainable leakage alerts; optional AI Copilot and owner-private assistant. No dashboard metric without formula, source, freshness and empty state.

Shared administration, security, privacy, automation, integration, quality and reliability are cross-cutting platform controls, not separate products.

## 3. MVP boundary — one real vertical slice first

### MVP-0: safe foundation
- Public website and admin preview split; real authentication before real records.
- Owner and staff accounts, MFA for owner/admin, server-side permissions, audit.
- PostgreSQL schema/migrations, backup and recovery plan.
- Verified service catalogue as draft until owner supplies menu.
- Business profile/configuration and role setup.
- CI lockfile, lint/typecheck/build, unit and integration test foundations.

### MVP-1: daily operations vertical slice
- Customer record with consent and privacy-safe fields.
- Service catalogue with effective-dated duration/price/policy snapshots.
- Staff availability, skills and shifts; room/equipment availability and buffers.
- Booking create/hold/confirm/reschedule/cancel with database conflict prevention.
- Front desk Today queue, check-in, service start/complete and room turnover.
- Checkout/invoice and payment status with provider sandbox before live payment.
- Daily reconciliation and basic owner report from actual records.
- Essential reminders only after consent and durable queue tests.

This is the first meaningful end-to-end acceptance gate. A booking calendar alone is not MVP.

### MVP-2: business efficiency and growth
- Inventory movement, low-stock alerts, supplier receiving and expense evidence.
- Lead inbox, enquiry forms, follow-up, missed-call task and customer history.
- Website content/SEO/local presence from verified facts.
- Feedback, complaint/service recovery and neutral review invitation.
- Owner-approved campaigns, social drafts and controlled publishing after official provider checks.
- Packages/memberships/gift cards only if owner confirms actual products and accounting treatment.

### MVP-3: intelligence and controlled AI
- Metric dictionary, source lineage, daily briefing, anomaly detection.
- Read-only Copilot with role-filtered data and citations to source records.
- Draft recommendations with evidence and estimated impact.
- Approved bounded actions only after deterministic APIs, audit, policy, idempotency and adversarial evaluation pass.
- Private Owner Personal Assistant separate from staff/customer data.

## 4. Explicitly out of scope until evidence or owner decision
- Multi-tenant SaaS, franchise/multi-location management, external customer onboarding.
- Consumer marketplace or public booking marketplace; the spa's own website is the primary owned channel.
- Medical/medspa diagnosis, treatment suitability decisions, clinical records or medical claims.
- Automated payroll/statutory filing/accounting advice; export and CA review only.
- Autonomous refunds, purchases, ad spend, price changes, staff disciplinary decisions or public publishing.
- Advanced dynamic pricing, complex commissions, loyalty tiers, subscriptions, gift cards or memberships until actual policy is confirmed.
- Voice AI receptionist until phone ownership, routing requirements, consent, provider capability, fallback and ROI are validated.
- Microservices, Kubernetes, Kafka, Redis, vector DB, separate CRM/CMS or multiple ORMs without measured need.

## 5. Competitor category benchmark — capability patterns, not independent quality ratings

Public vendor product pages for Fresha and Zenoti describe recurring beauty/wellness software capability patterns:
- Appointment calendar, online booking, staff/resource scheduling, buffers and waitlists.
- Customer profiles/history, forms/notes, consent and communication.
- Deposits/payment policies, POS/checkout, memberships/packages/gift cards and loyalty.
- Staff roles, shifts, permissions, commissions and timesheets.
- Inventory/retail, suppliers and stock control.
- Reminders, marketing, reviews/referrals, reporting and increasingly AI reception/engagement.

Sources:
- Fresha feature catalogue: https://www.fresha.com/for-business/features
- Fresha spa product overview: https://www.fresha.com/for-business/spa-and-sauna
- Zenoti spa management overview: https://www.zenoti.com/spa-management-software
- Zenoti platform overview: https://www.zenoti.com/platform

These are vendor-authored marketing descriptions, not independent product audits, verified customer outcomes or proof that every feature is available in India or at a particular plan/price. Muse must not copy competitor UI or claim feature parity without testing.

## 6. What Black Scissor should do differently
- Brand-led premium experience, not a generic marketplace listing.
- One simple daily command view for a small team; avoid enterprise complexity.
- Treatment-room and therapist-aware scheduling from the start, with realistic buffers/turnover.
- Accurate service and price presentation; no invented offers or fake reviews.
- Strong front desk handoff and clear appointment states.
- Owner visibility into money, stock and exceptions without exposing unnecessary sensitive data.
- Automation that reduces repetitive work but never spams customers or silently moves money.
- AI added only where it measurably saves owner/staff time and remains explainable.

## 7. Five-value feature gate
For every proposed feature, record:
1. Time saved per week or mark Not yet measured.
2. Tools/subscriptions removed or consolidated, with verified cost.
3. Ease of use/training and error reduction.
4. Business outcome (bookings, no-shows, repeat visits, margin, stock waste) with baseline and measurement plan.
5. Feasibility, risk, privacy, recurring cost and named operating owner.

Defer features that add recurring cost, training or maintenance without a measured business outcome.

## 8. Business-specific acceptance scenarios
- Front desk can see today's schedule, room/staff assignment and exceptions in one place.
- Two simultaneous booking attempts cannot allocate the same room or therapist.
- Customer receives only accurate pending/confirmed/cancelled messages.
- Staff sees only assigned bookings and necessary customer instructions.
- Owner can reconcile sales, payment settlement, refunds and cash close.
- Stock consumption and adjustment are traceable to service/actor/reason.
- Marketing never contacts opted-out customers.
- Owner dashboard never presents sample values as live.
- If internet/provider/AI fails, staff has a documented manual fallback and can reconcile later.

## 9. Owner decisions before live configuration
Use `00-governance/OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md`. In particular, do not invent service names/prices/durations, room capabilities, staff skills/shifts, opening hours, deposit/cancellation/refund policy, tax setup, provider accounts or package rules.
