# Operational Workflows & Acceptance Criteria

**Purpose:** Give Muse buildable, testable requirements for the real spa workflow. The existing domain decomposition remains the full scope authority; this file makes the highest-risk journeys explicit.

## 1. Customer journey and CRM

### Lead capture sources
Website form, phone/manual entry, WhatsApp/manual entry, Instagram/social enquiry entered by staff, walk-in and referral. Record source, campaign/UTM where available, preferred contact channel/language, consent and assignment. Do not scrape or auto-import private messages without an approved integration and lawful basis.

### Lead lifecycle
`new → contacted → qualified → booking_offered → converted`; alternates `unqualified`, `lost`, `do_not_contact`. Each status change records actor/time/reason. Follow-up tasks have owner, due time, channel, status and outcome.

### Customer profile
Minimum useful profile: name, verified contact point(s), preferred language/channel, consent, appointments, visit history, packages/entitlements, invoices and staff-visible preferences. Sensitive notes are restricted; avoid collecting medical history unless genuinely necessary for a defined service and approved consent/retention policy.

### Acceptance tests
- Duplicate phone/email detection proposes merge; it never silently merges two people.
- Consent is channel- and purpose-specific; opt-out suppresses future marketing.
- Front Desk can view only fields needed for their tasks; staff sees assigned-service minimum data.
- Lead assignment and follow-up due dates are auditable.
- Convert lead to customer/appointment without duplicate customer creation.
- Customer data export/deletion requests enter a tracked privacy workflow with identity verification and legal-hold handling.

## 2. Service catalogue and pricing

Each service needs owner-approved name, description, category, duration, buffer, price, tax treatment, required staff skill, room/equipment, add-ons, active dates and public visibility. Keep draft/published/archived versions. Price changes create a new effective-dated version; existing invoice/booking snapshots remain unchanged. Do not publish incomplete services or invent any values.

**Acceptance:** only active published services appear publicly; price/duration shown exactly from approved version; staff/resource requirements validated; historical invoice and booking snapshots remain stable after edits.

## 3. Booking and calendar

Customer/staff booking flow:
1. Choose service and optional add-ons.
2. Choose preferred staff or “any eligible staff” if enabled.
3. Select a server-computed slot.
4. Enter contact details and required consent.
5. Create a short-lived hold; show clear expiry.
6. Confirm under the configured policy (manual approval, deposit or immediate confirmation).
7. Send confirmation only after durable commit and required payment/approval.
8. Reschedule/cancel through policy-aware state transition; preserve history.

Admin calendar supports day/week/resource views, appointment details, waitlist, walk-in and manual booking with reason. Manual override requires permission and reason; it cannot bypass a hard resource conflict without an explicit owner policy.

**Acceptance:** two simultaneous attempts for the last slot cannot both succeed; no staff/room double allocation; hold expiry releases capacity; no confirmation is sent for rolled-back transactions; retries with same idempotency key do not create duplicates; timezone boundaries and DST tested; waitlist offer expiry and acceptance are race-safe.

## 4. Staff, shifts and verification

Staff record includes employment/engagement status, role, skills, service eligibility, availability, shift, break, leave, attendance and restricted credential evidence. Keep HR/compensation private from Front Desk and other staff.

Credential verification:
1. Staff submits credential metadata and necessary evidence.
2. Authorized reviewer checks source/issuer, scope and expiry.
3. Reviewer approves, rejects or requests more evidence with reason.
4. System records reviewer and audit trail.
5. Expiry reminders are generated; expired/revoked qualifications remove service eligibility.
6. Staff cannot review their own evidence.

**Acceptance:** pending/rejected/expired credentials cannot satisfy restricted service requirements; reviewer action is attributable; evidence access is role-limited; expiry and revocation immediately affect future availability; existing bookings raise a safe exception for manager resolution, not silent reassignment.

## 5. Rooms, equipment and hygiene

Rooms and equipment have capabilities, status, maintenance blocks and cleaning/turnover buffers. Appointment allocation reserves all required resources. Checklists can be configured for opening, closing, cleaning and inspection.

**Acceptance:** resource conflicts are prevented transactionally; failed hygiene inspection blocks the room; maintenance block invalidates future slot availability; staff cannot mark unavailable room available without required inspection/permission.

## 6. Front desk and service delivery

Arrival list → booking/contact verification → consent check → consultation only where necessary → staff handoff → in-service → completion → checkout. Walk-in flow must use the same availability/resource rules. Capture service incidents with restricted access and escalation; do not expose sensitive details in general notes.

**Acceptance:** no-show/late/declined states are explicit; only authorized staff can start/complete assigned sessions; add-on requires customer acceptance and price confirmation; service completion is timestamped and auditable.

## 7. POS, payments and refunds

Cart → price snapshot → invoice → payment attempt → confirmed/failed/unknown → receipt/settlement. Manual cash/UPI recording requires role and reference/evidence where configured. Unknown payment status must be reconciled before retry to avoid double charge. Refunds are separate records linked to original payment and require approval thresholds.

**Acceptance:** posted invoices/ledger entries cannot be silently edited; refunds are idempotent and permissioned; payment webhooks are signature-checked and replay-safe; cash close reports variance; all money uses integer minor units/decimal-safe calculations; no card data stored.

## 8. Inventory and procurement

Stock movement ledger records purchase receipt, service consumption, sale, wastage, return, transfer and count adjustment with actor/reason. Service consumption rules are versioned. Low-stock alerts are suggestions, not purchases.

**Acceptance:** stock cannot be changed by direct overwrite; duplicate receipt is idempotent; negative stock blocked unless owner-approved exception policy; purchase order requires approval; stocktake adjustment preserves before/after evidence.

## 9. Marketing, reviews and communications

Content lifecycle: draft → review → approved → scheduled → published/failed/withdrawn. Asset rights/source and approval recorded. Customer marketing messages require valid consent and opt-out handling. Review requests must be neutral and never filtered to only happy customers.

**Acceptance:** no public post without required approval; failed publishing visible and retryable; consent/quiet hours/frequency caps enforced; review content and rating are genuine and sourced; no synthetic review, rating, testimonial or KPI.

## 10. Reporting and audit

Reports must state period, timezone, filters, source and last refresh. Distinguish gross sales, collected payments, refunds, taxes, expenses and profit; never label sales as profit. Show missing/incomplete data explicitly. Audit events must be searchable by authorized roles and resistant to alteration.

**Acceptance:** report totals reconcile to source records; permission checks apply to exports; financial reports unavailable to unauthorized roles; no fabricated demo values shown as live; export is logged and rate-limited.

## 11. Minimum end-to-end journeys before MVP sign-off

1. Owner invites manager and front-desk users; MFA and permission checks pass.
2. Owner configures service, price, duration, room requirement and verified staff skill.
3. Customer submits enquiry; lead is assigned; consent captured; follow-up recorded.
4. Customer requests booking; server checks staff, room, business hours and buffers; hold/confirmation follows policy.
5. Two concurrent customers compete for one slot; only one booking commits.
6. Customer arrives; front desk checks in; eligible staff starts/completes service.
7. Checkout creates invoice; payment is recorded once; receipt and ledger reconcile.
8. Cancellation/reschedule follows policy; capacity and waitlist update safely.
9. Staff credential expires; future restricted assignment is blocked and manager gets an exception.
10. Stock consumption is recorded; low-stock alert appears; purchase requires approval.
11. Unauthorized staff cannot access customer export, payroll, refund approval or integration secrets.
12. Backup restore and audit trace are demonstrated in staging.

## 12. Definition of done

A workflow is done only when:
- UI, API, persistence and authorization all work end-to-end.
- Validation, empty/loading/error/partial-success states exist.
- Unit + integration + E2E tests cover success and failure paths.
- Audit and privacy behavior is evidenced.
- Accessibility and responsive review passes.
- Documentation and implementation status match reality.
- No mock data is represented as real business activity.
