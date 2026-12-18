# Owner Discovery & Configuration Register — Black Scissor Spa

**Purpose:** Collect only decisions and source facts required to configure the real spa. This is not a generic questionnaire and does not authorize Muse to invent defaults.
**Known owner-reported baseline:** 3 treatment rooms; 5 staff; spa, salon, skincare and beauty service categories. Confirm these remain current before production setup.
**Address:** Owner-selected signboard transcription is recorded in DEC-015; map pin, postal code, contact ownership and hours remain unverified.

## 1. Decision states
- VERIFIED: source inspected and owner confirms.
- OWNER_DECISION_REQUIRED: only owner can decide.
- PROFESSIONAL_REVIEW: CA/legal/qualified professional review required.
- RESEARCH_REQUIRED: evidence can be gathered from official sources, then owner confirms.
- BLOCKED: missing input prevents safe implementation.
- NOT_APPLICABLE: owner explicitly confirms not used.

## 2. Discovery register

| ID | Area | Required facts / decision | Why it matters | Current status |
|---|---|---|---|---|
| OD-001 | Business identity | Legal/trading name, entity type, GSTIN applicability, public brand name | Invoice, footer, legal and tax | OWNER_DECISION_REQUIRED / CA |
| OD-002 | Location | Exact map pin, postal code, entrance/parking, business phone ownership | Local SEO, contact and arrival | RESEARCH_REQUIRED + owner confirm |
| OD-003 | Hours | Weekly hours, holidays, appointment cutoffs, timezone | Availability and customer promises | OWNER_DECISION_REQUIRED |
| OD-004 | Service catalogue | Service IDs/names/categories, descriptions, inclusions/exclusions | Website, booking and POS | BLOCKED |
| OD-005 | Pricing | Price, tax treatment, effective date, discounts/override rules | Booking and billing | BLOCKED + CA |
| OD-006 | Duration/buffers | Service duration, setup/cleanup, room turnover, late-arrival tolerance | Capacity and booking | BLOCKED |
| OD-007 | Staff | Staff identities, role, active status, skills, qualifications where relevant | Permissions and assignment | OWNER_DECISION_REQUIRED |
| OD-008 | Shifts | Weekly shifts, breaks, leave, overtime, availability | Scheduling | OWNER_DECISION_REQUIRED |
| OD-009 | Rooms/equipment | Room IDs, capabilities, equipment, maintenance/cleaning state | Resource allocation | OWNER_DECISION_REQUIRED |
| OD-010 | Booking policy | Hold expiry, confirmation, deposit, cancellation, reschedule, no-show, late arrival | Customer terms and payments | OWNER_DECISION_REQUIRED |
| OD-011 | Payment | Accepted methods, gateway, cash/card/UPI, settlement account owner | Checkout and reconciliation | OWNER_DECISION_REQUIRED |
| OD-012 | Refunds | Full/partial refund, approval threshold, refund method, exceptions | Financial control | OWNER_DECISION_REQUIRED + CA |
| OD-013 | Packages | Memberships, prepaid sessions, gift cards, expiry/freeze/refund | Liability accounting | OWNER_DECISION_REQUIRED + CA |
| OD-014 | Commission/payroll | Staff commission basis, tips, incentives, attendance and payroll export | HR/finance privacy | OWNER_DECISION_REQUIRED + CA |
| OD-015 | Inventory | Items/SKUs, units, opening stock, par levels, suppliers, consumption recipes | Cost and stock control | OWNER_DECISION_REQUIRED |
| OD-016 | Customer data | Fields collected, notes visibility, consent wording, retention and access | Privacy and CRM | OWNER_DECISION_REQUIRED + legal |
| OD-017 | Channels | Official domain, email, phone, WhatsApp, Instagram, Facebook, Google profile | Lead/reception/integrations | RESEARCH_REQUIRED + owner confirm |
| OD-018 | Marketing | Brand copy, approved offers, audience, spend limits, review process | Growth and compliance | OWNER_DECISION_REQUIRED |
| OD-019 | Staff workflow | Walk-ins, waitlist, double services, couples/groups, staff substitution, breaks | Real scheduling rules | OWNER_DECISION_REQUIRED |
| OD-020 | Safety/service suitability | Who handles contraindication/safety questions; approved disclaimers/escalation | Avoid diagnosis/unsafe advice | PROFESSIONAL_REVIEW |
| OD-021 | Finance close | Cash close, expense evidence, invoice numbering, accounting export | Ledger and reconciliation | OWNER_DECISION_REQUIRED + CA |
| OD-022 | Hosting/budget | Region, monthly cap, recovery targets, support expectations | Infrastructure selection | OWNER_DECISION_REQUIRED |
| OD-023 | Launch | Pilot date, scope, staff training, rollback and support owner | Controlled release | OWNER_DECISION_REQUIRED |
| OD-024 | Data migration | Existing customer/booking/stock data sources, consent provenance, quality | Import and privacy | OWNER_DECISION_REQUIRED |

## 3. Safe implementation without owner inputs
Muse may implement configurable schemas, empty states, policy versioning, draft service catalogue, synthetic test fixtures, role/permission scaffolding, non-production test data and admin forms marked draft. Muse must not seed real service prices, real staff identities, real shifts, real hours, GST values, provider credentials, customer data or live booking availability.

## 4. Configuration activation gate
A configuration cannot become Active until it has: source/evidence, owner confirmation, applicable professional review, effective date, author, approver, version, impact summary, rollback and audit event. Changes affecting existing bookings preserve the original policy/price snapshot.

## 5. Data handling
Use synthetic data in public Git and CI. Never commit real customer/staff PII, identity documents, payment data, health notes, credentials, private messages or raw exports. Production imports require a separate controlled process with access logs, consent/retention review, encryption and deletion plan.

## 6. Owner discovery report format
For each OD item report: verified fact; source; date; confidence; decision owner; implementation impact; blocking dependencies; accepted decision ID; next action. Keep unknowns visible rather than filling them with plausible guesses.
