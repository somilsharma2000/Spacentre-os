# Booking & Resource Integrity

Booking is a constrained resource-allocation transaction, not a calendar UI.

## Required inputs
Customer, service(s), duration, start/end, staff skill, staff member, room, equipment, buffers, business hours, staff shift/leave, resource maintenance blocks, booking policy, deposit requirement and timezone.

## Appointment lifecycle (candidate)
Draft → Hold → PendingPayment → Confirmed → CheckedIn → InService → Completed.
Exceptional states: Expired, Cancelled, NoShow, ReschedulePending, PaymentException.

Payment status is independent: Initiated, Authorized (if supported), Captured, Failed, PartiallyRefunded, Refunded, Disputed, ReconciliationRequired.

## Integrity requirements
- Prevent overlapping allocation for staff, room and required equipment.
- Validate service compatibility, skills, shifts, opening hours, breaks, cleaning buffers and maintenance.
- Create temporary holds with expiry; release expired holds safely.
- Confirm using a transaction and final server-side availability check.
- Reschedule atomically: reserve new resources before releasing old allocation.
- Enforce idempotency for booking commands and payment callbacks.
- Use a consistent business timezone; store timestamps in UTC and preserve local business-time rules.
- Do not assume frontend availability guarantees a slot.

## Mandatory concurrency tests
1. Many customers request the same final slot simultaneously.
2. Two appointments contend for one therapist.
3. Room overlap despite different staff.
4. Shared equipment conflict.
5. Buffer overlaps next appointment.
6. Appointment crosses shift/business closing.
7. Payment captured but client closes browser.
8. Duplicate and out-of-order payment webhook.
9. Two staff reschedule the same appointment.
10. Expired hold races with payment success.
11. DST/timezone conversion edge cases if business timezone rules require them.
12. Service duration or price changes after booking.

## Acceptance
No double allocation under concurrent load; no duplicate appointment/payment from retries; every exception has a visible recovery path and audit trail. Validate PostgreSQL range/exclusion constraint design with real migrations and concurrency tests.
