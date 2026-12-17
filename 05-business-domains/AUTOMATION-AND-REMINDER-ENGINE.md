# Automation & Reminder Engine

**Status:** Target design; scheduler, queue and providers are not implemented.

## Processing architecture
Domain event or schedule -> transactional outbox -> dispatcher -> durable queue -> worker -> re-check source state and consent -> channel adapter -> provider receipt webhook -> execution log and audit. Cron alone is not a reliable reminder system. Use durable delayed jobs/workflows and persisted execution state.

## Trigger catalogue
Booking created/confirmed/rescheduled/cancelled; appointment approaching; deposit/payment due or changed; waitlist slot opened; lead response SLA; rebooking eligibility; package/membership expiry; low stock; staff shift/leave exceptions; opening/closing checklist; daily close; post-visit review request; integration token expiry; scheduled content; backup/reconciliation/report jobs.

## Policy model
Each automation defines trigger, conditions, audience, channel preference, template version, timezone, send window, quiet hours, lead time, consent/legal basis, frequency cap, suppression, fallback, retry policy and expiry. Example reminder intervals are not approved until owner confirms them.

## Idempotency and race protection
Unique execution key from source event + automation version + recipient + channel + occurrence. Use provider idempotency where supported. Lease jobs with expiry/heartbeat. Re-read appointment/payment/consent immediately before sending. Cancel stale reminders after reschedule/cancellation/opt-out. Deduplicate provider webhook IDs and handle out-of-order events. Ambiguous timeout requires reconciliation before resend.

## State model
Pending -> Claimed -> Running -> AcceptedByProvider -> Delivered/Read only when provider confirms. Exceptions: Suppressed, Cancelled, Expired, RetryScheduled, FailedPermanent, UnknownNeedsReconciliation, DeadLetter. HTTP acceptance is not delivery.

## Retry and operations
Classify transient/permanent errors; exponential backoff with jitter; honor Retry-After; bounded attempts and job age; DLQ with safe error, correlation ID, source, attempt history and manual replay. Replay re-checks current source and consent. Alert on queue depth, oldest job, failure rate and DLQ growth.

## Consent and safety
Separate transactional from marketing purpose. Record channel, source, timestamp, notice/template version and opt-out. Enforce suppression and frequency caps. Quiet hours follow configured local timezone. Avoid sensitive service details in lock-screen previews.

## Automation builder
Typed allowlisted actions only; no arbitrary code, SQL or URLs. Draft/test mode, audience preview, versioning, approval, pause, kill switch, run limits, spend limits, loop detection and dry-run explanation.

## Initial workflows
Booking confirmation; appointment reminders; cancellation/reschedule; payment/deposit status; lead SLA; waitlist; post-visit feedback; review request; consented rebooking nudge; package expiry; low stock; opening/closing; integration health; failed-job escalation; verified daily owner summary.

## Acceptance tests
Worker crash after provider acceptance; duplicate outbox dispatch; reschedule after enqueue; opt-out immediately before send; provider timeout; webhook before response and out-of-order events; DST boundary; quiet hours; rate limit/backlog; DLQ replay after source change; automation loop; partial channel failure.

## Product placement and user experience

Automation is shared infrastructure, not a separate standalone product that fragments the Spa OS. Configure and discover automations in context:
- Booking: confirmations, reminders, reschedules, cancellations and waitlist.
- CRM: lead response SLA, follow-up, rebooking and retention.
- Inventory: low-stock alerts and purchase-order drafts.
- Growth: content calendar, approval and scheduled publishing.
- Operations: opening/closing, room turnover, cleaning and equipment tasks.
- Finance: payment-due, reconciliation exceptions and daily-close reminders.

The underlying engine, audit history, retry controls, pause/kill switch and failure queue remain centralized for authorized administrators. Ordinary staff should see only the controls and status relevant to their role and task. Do not add a separate top-level Automations destination unless later usability testing proves it is necessary.

Automation may draft or prepare work, but financial changes, external publishing, purchases, refunds and sensitive customer communications require the configured approval and permission policy.


## Owner assistant reminders and proactive follow-through

The automation engine must support personal-assistant workflows as well as spa operations:
- One-time, recurring and event-triggered reminders.
- Owner tasks, delegated team tasks, due dates, recurrence, snooze, escalation and completion evidence.
- Daily agenda, opening/closing briefings, pending approvals and end-of-day wrap-up.
- Follow-up reminders for enquiries, customer complaints, suppliers, staff actions and unresolved decisions.
- Weekly/monthly reports and business review delivery.
- Alert thresholds configurable by owner; quiet hours and channel preferences.
- Deduplicate reminders and prevent reminder loops. Re-check current state before sending; cancel obsolete reminders after booking changes, task completion or opt-out.
- Support in-app first, then connected email/WhatsApp/push channels only after permissions, consent and provider verification.
- Every reminder records schedule, recipient, trigger, delivery state, retries, suppression reason and audit event.
