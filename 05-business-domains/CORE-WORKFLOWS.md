# Core Business Workflows & Failure Handling

## A. Lead-to-visit
1. Capture enquiry from website, phone, WhatsApp, social or walk-in.
2. Record source, timestamp, consent and contact preference.
3. Resolve customer identity using safe matching; never merge by name alone.
4. Assign owner/queue and response SLA.
5. Convert to booking only after availability and policy validation.
6. Attribute completed visit and paid revenue to source/campaign where evidence supports it.

Failures: duplicate enquiry, invalid phone, opt-out, source missing, agent unavailable, webhook delay. Recovery: dedupe key, manual review, retry-safe intake and visible unassigned queue.

## B. Booking-to-service
1. Select service and valid price/duration version.
2. Determine required staff skills, room/equipment and buffers.
3. Check business hours, staff shift/leave, resource blocks and existing reservations.
4. Create expiring hold.
5. Collect required deposit, if configured.
6. Confirm atomically; issue confirmation and reminder schedule.
7. Check in, mark service started/completed, record authorized notes and add-ons.

Failures: contention, expired hold, payment success with callback delay, resource maintenance, staff absence, late arrival. Recovery: final DB constraint, reconciliation worker, waitlist/manual reassignment and audit event.

## C. Checkout and finance
1. Build invoice from completed service and approved price/tax version.
2. Apply authorized discount/package redemption/tip.
3. Record one or more payment tenders (cash, UPI, gateway, split tender).
4. Match provider capture/settlement and gateway fee.
5. Issue receipt; record refunds as reversal entries.
6. Close day with cash and payment reconciliation.

Failures: duplicate capture, partial payment, refund pending, settlement mismatch, wrong tax code. Never edit or delete ledger history to “fix” a mismatch; use a correcting/reversal entry.

## D. Customer retention
Use consented customer preferences, visit history and service cadence to suggest rebooking. Apply opt-out and frequency caps. Never infer health status or sensitive attributes for marketing. Measure repeat visits and completed revenue, not only messages sent.

## E. Content publishing
Research → brief → asset → platform-specific copy/format → rights/brand checks → approval → scheduled jobs → per-platform publish → result verification → analytics. A multi-channel post is a parent campaign with separate destination jobs. Partial success is a first-class state; retry failed destinations only.

## F. AI action
User request → authenticate actor → classify intent → retrieve authorized context → propose typed action → policy/permission check → approval if required → execute idempotently → verify result → audit → report evidence. Any failed authorization blocks the action; AI cannot approve its own action.
