# Lead-to-Customer Lifecycle, Reception & Retention Specification

**Status:** Detailed product/engineering specification; implementation and provider connections are not verified.
**Canonical domain:** CRM & Sales, integrated with Telephony, Booking, Customer, Automation, Marketing and AI Copilot.

## 1. Outcome

No genuine enquiry should disappear without an owner, status, next action or documented reason. Every inbound call, missed call, website form, WhatsApp enquiry, Instagram DM, walk-in, referral and campaign lead should enter one canonical lead lifecycle. Once a person books or becomes a customer, preserve the same identity and full interaction history without duplicate records.

## 2. Lead sources and intake

Supported source adapters:
- Inbound phone calls: answered, missed, abandoned, voicemail and callback requests.
- Website: contact form, booking intent, click-to-call, WhatsApp click, offer enquiry, chat.
- WhatsApp Business Platform: inbound conversations and approved webhook events.
- Instagram/Facebook: inbound DMs, comments that become enquiries and lead forms only where official permissions support them.
- Walk-in/front desk, referral, existing customer, campaign, Google Business Profile and manual staff entry.
- Paid campaigns: source, medium, campaign, content, term, landing page, click IDs where permitted and captured.

Each intake event should store channel, external event ID, source/campaign, received timestamp, timezone, business line/number, consent evidence if applicable, assigned owner, payload provenance and processing status. Webhooks must be signature-verified, idempotent and replay-safe.

## 3. Call handling and missed-call recovery

### Call event lifecycle
Call initiated/received → ringing → answered / missed / busy / failed / abandoned → ended → disposition → lead/customer match → follow-up/task if required.

Capture only what the telephony provider legitimately supplies: provider call ID, direction, caller/called number, timestamps, ring/talk duration, result, agent/extension, transfer, callback request and recording/transcription references where enabled.

### Missed call workflow
1. Receive signed provider webhook.
2. Verify event signature, provider account and event uniqueness.
3. Normalize number to E.164; do not assume country when ambiguous.
4. Match to existing customer/lead using verified contact identity; ambiguous matches go to human review.
5. If no match, create a new unqualified lead with source=phone and state=New.
6. Create a callback task with configurable SLA based on opening hours, lead source and priority.
7. Notify assigned staff; escalate overdue tasks to manager.
8. Send a message only if the person has the required channel permission/consent and the message is allowed. Otherwise create a staff callback task only.
9. Record every attempt, outcome, next action and owner.
10. Close or nurture only with a reason and policy-compliant disposition.

Do not assume a missed call authorizes WhatsApp/SMS/marketing contact. A call-back by a staff member is a separate action with local calling/privacy rules.

### Call recording and AI transcription
- Disabled by default until lawful basis, notice, retention, access and provider configuration are reviewed.
- Play a clear recording/transcription notice where required and obtain consent where required.
- Separate raw recording, transcript, AI summary and human-verified notes.
- Do not infer health conditions, sensitive attributes or treatment suitability from a call.
- Restrict recording access; redact payment credentials and sensitive details; define deletion schedule.
- AI summaries are suggestions, not the authoritative call record. Staff can correct them.

## 4. Lead pipeline state machine

Suggested states:
- New → Contact Attempt Due → Contacted → Qualified → Consultation/Visit Proposed → Booking Pending → Booked/Converted.
- Alternative terminal states: Not Interested, Invalid/Spam, Duplicate, Unreachable (after configured attempts), Lost (mandatory reason), Do Not Contact.
- Nurture states: Follow-up Scheduled, Waiting for Customer, Reconnect Eligible, Re-engagement Suppressed.

Every transition has allowed roles, required fields, event/audit entry, task side effects and reversible/irreversible classification. Do not permit arbitrary status text or silently jump to Won/Converted without a booking/invoice/customer link.

### Lead record fields
- Canonical lead ID; name; normalized phone/email; preferred language/channel; source and campaign attribution.
- Service interest(s), preferred day/time, location/branch if applicable, customer-provided notes (minimized).
- Assigned owner/team, priority with reason, current status, created/updated timestamps.
- Last contact, last outcome, next action, due time, attempt count and lost reason.
- Separate channel permissions/consent records and suppression flags.
- Related calls, messages, forms, appointments, invoices, complaints and tasks.

Avoid collecting unnecessary personal data. No sensitive treatment/medical notes in marketing lead fields.

## 5. Follow-up engine

### Follow-up task lifecycle
Created → Assigned → Due → Attempted → Outcome Recorded → Next Action Scheduled / Completed / Escalated / Suppressed.

Each task must include lead/customer, reason, channel, due date/time, assigned user, approved template or call script, priority, SLA, attempt count, last result and next action. Task completion requires an outcome, not just clicking Done.

### Configurable cadence
Use owner-approved, per-source and per-stage policies rather than one universal spammy sequence. Example starting policy for testing only:
- New web enquiry: immediate staff alert; first human response target within configured business-hours SLA.
- Missed call: prompt callback task; no unsolicited marketing message.
- No response: limited retry schedule with quiet hours and maximum attempts.
- Booking pending: follow-up only while the offer/availability is still valid.
- Post-visit: service feedback request after verified completion.
- Rebooking: only when a service-specific interval is approved and marketing consent exists.
These are configurable examples, not live promises or final business policy.

Before every send/call, re-check current lead state, appointment state, consent, opt-out, quiet hours, contact frequency, duplicate suppression and message eligibility. Cancel stale follow-ups after booking, cancellation, opt-out, complaint escalation or customer response.

## 6. Re-engagement and offers

- Segment by genuine service interest, prior service, recency and customer-stated preferences only where allowed.
- Offer must exist in the approved Offer Catalogue with active dates, eligible services, price/discount rules, exclusions, capacity, redemption limit and owner approval.
- AI may propose a segment and draft offer; it cannot invent discounts, expiry dates, scarcity, results or eligibility.
- No targeting based on sensitive inferences.
- No repeated promotional contact without valid marketing permission.
- Respect opt-out immediately across channels and maintain suppression list.
- Measure delivered, responded, booked, redeemed, net revenue and margin only when source data supports it.
- Require owner approval for campaign audience, spend, discount and launch.

## 7. Customer lifecycle

Lead → Qualified → Booking → Checked In → Service In Progress → Completed → Paid/Partially Paid/Outstanding → Feedback Requested → Review/Complaint → Rebooking/Nurture → Inactive/Archived.

A customer may have multiple leads and appointments, but one canonical customer identity where confidently verified. Merge candidates require staff review; never auto-merge on name alone.

## 8. Customer service and complaints

- Unified timeline for calls, enquiries, bookings, messages, visits, invoices, preferences and feedback.
- Complaint categories, severity, assigned owner, SLA, resolution, customer communication and escalation.
- Sensitive complaints, injury/adverse reaction allegations, harassment, payment disputes and safety concerns route immediately to a human manager; AI must not diagnose, admit legal liability or promise compensation.
- Customer-facing AI must disclose it is an automated assistant when required by policy/law and provide a human handoff.

## 9. Contact and consent ledger — mandatory

Consent is channel- and purpose-specific, not one global boolean. Record:
- Person/contact point, channel (call/SMS/WhatsApp/email/Instagram), purpose (transactional/service/marketing), status, capture source, exact disclosure/version, timestamp, evidence and expiry/review if applicable.
- Opt-out source/time and suppression scope; opt-out must propagate across all automation queues before dispatch.
- Do not infer consent from an existing phone number, previous purchase, missed call, public profile, business card or website visit.
- Transactional reminders and promotional offers must be classified separately.
- In India, commercial SMS/voice rules, DLT registration, headers/templates and customer preferences must be checked with TRAI/DLT and the chosen provider before enabling. Legal counsel/provider review required.
- WhatsApp policy requires appropriate opt-in, approved templates for business-initiated conversations and honoring opt-outs. Recheck current policy before implementation.

## 10. Automation safety and delivery reliability

- Outbox pattern; unique provider event IDs; idempotency keys; retry with backoff; dead-letter queue; replay controls.
- Before dispatch, re-evaluate current state and policy.
- Per-contact and per-channel frequency caps, business hours, quiet hours and global kill switch.
- No duplicate follow-up when multiple webhooks arrive.
- Provider timeout is Unknown, not Failed or Sent; reconcile by provider status/webhook before retrying.
- Separate queued, accepted, sent, delivered, read, failed and undeliverable states. Only provider evidence advances status.
- Never retry non-idempotent actions blindly.
- Keep manual fallback and visible failure queue.

## 11. Required reports and KPIs

- Leads by source/campaign/service/stage/owner.
- First response time, contact rate, qualification rate, booking conversion and lead-to-visit conversion.
- Missed calls, callback SLA, callback completion and recovered bookings.
- Follow-up due/overdue, attempts per conversion, unreachable and lost reasons.
- Customer repeat rate, rebooking interval, inactive cohort and reactivation conversion.
- Opt-in/opt-out, delivery failures, complaints, blocks and channel quality.
- Campaign cost, qualified leads, confirmed bookings, collected revenue and margin where actual costs exist.
- Report definitions, time zone, date range, freshness and drill-down to records mandatory. Do not equate lead volume with revenue.

## 12. Acceptance and adversarial tests

- Duplicate webhook creates one call/lead/task only.
- Caller number matches two records → no automatic merge or wrong disclosure.
- Opt-out arrives while message queued → send suppressed.
- Lead books before reminder dispatch → stale follow-up cancelled.
- Customer replies during retry wait → sequence pauses and task is reassessed.
- Provider times out after accepting message → no duplicate send.
- Quiet hours and timezone boundaries enforced.
- DND/consent state missing → promotional communication blocked.
- Agent cannot invent an offer, price, slot or discount.
- Staff cannot see restricted customer/finance fields.
- Call recording disabled without required approval/notice.
- Complaint escalation cannot be closed by AI without authorized human resolution.
- Webhook replay, out-of-order events and dead-letter replay remain consistent.
- Every transition and outbound communication is auditable.

## 13. Implementation order

1. Customer identity + contact/consent ledger + audit events.
2. Lead pipeline and manual lead entry.
3. Website forms and UTM attribution.
4. Follow-up task engine and reminders (in-app first).
5. Telephony provider adapter and missed-call events (test number/sandbox first).
6. WhatsApp adapter with templates, opt-in and opt-out (test account first).
7. Unified inbox and staff assignment.
8. Feedback/review workflow.
9. Re-engagement and offers with approvals.
10. AI-assisted triage, summaries, drafts and then controlled execution.
11. Attribution/reporting and continuous optimization.

No provider account or production messaging is considered connected until credentials/scopes, webhook verification, live test, delivery evidence, failure path and owner approval pass.
