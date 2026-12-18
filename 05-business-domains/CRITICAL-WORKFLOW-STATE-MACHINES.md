# Critical Workflow State Machines — Black Scissor Spa OS

**Status:** Design baseline. These state machines are proposed business contracts; owner policies and implementation tests remain pending.
**Priority:** Booking/resource integrity, payment/checkout, customer consent, inventory, outbound communications and AI approvals are release-critical.

## 1. Booking lifecycle (WF-007, WF-008, WF-009)
States:
- REQUESTED: request received; no capacity promised.
- HELD: temporary capacity reserved until explicit expiry.
- CONFIRMED: policy and required deposit/payment conditions satisfied.
- CHECKED_IN: customer arrived and front desk verified identity/booking.
- IN_SERVICE: authorized staff started service after readiness checks.
- COMPLETED: service delivery recorded and checkout eligibility created.
- CANCELLED: cancellation accepted under policy snapshot.
- NO_SHOW: authorized staff marks missed appointment under policy.
- EXPIRED: hold expired without confirmation.
- RESCHEDULE_PENDING: proposed new slot being validated.
- RECONCILIATION_REQUIRED: external outcome ambiguous; manual/provider check required.

Rules:
- Booking status and payment status are separate state machines. A payment success does not by itself confirm booking; a booking confirmation does not imply settled payment.
- Every state transition records actor, timestamp, reason, policy version, source and correlation ID.
- Allocation includes staff + room + required equipment + skill compatibility + buffers.
- Confirm/hold/reschedule uses one transaction and database-level overlap constraint. A failed transaction returns fresh availability, never silently chooses another slot.
- Hold expiry is deterministic and idempotent. A hold is not extended by refresh or duplicate submit unless policy explicitly says so.
- Reschedule is an atomic replacement: new capacity acquired before old allocation released; rollback restores original booking if new allocation fails.
- Cancellation/refund policy is snapshotted at booking; later policy changes do not silently rewrite an existing booking.
- Manual overrides require permission, reason and audit.
- Customer sees REQUESTED/HELD/CONFIRMED accurately; no “confirmed” until commit succeeds.

## 2. Payment lifecycle (WF-013, WF-014)
States:
- NOT_REQUIRED; INITIATED; PENDING_PROVIDER; AUTHORIZED; CAPTURED; FAILED; UNKNOWN; PARTIALLY_REFUNDED; REFUNDED; RECONCILIATION_REQUIRED.
Rules:
- Internal payment intent and provider transaction IDs are distinct.
- Use idempotency key per logical capture/refund. Store request hash and result; reject key reuse with different payload.
- Provider calls occur outside DB transaction. Record intent first, call provider, then persist provider result via verified response/webhook.
- If timeout occurs after provider may have captured, mark UNKNOWN/RECONCILIATION_REQUIRED and query provider before retry.
- Webhook signature, timestamp/replay window, provider event ID and amount/currency/reference must be checked.
- Refund is a new reversal/adjustment record linked to original payment; never delete or overwrite original capture.
- Reconciliation compares internal intents, provider status, settlement/fees and invoice/ledger postings. Unexplained variance blocks close and raises alert.
- Never store raw card PAN/CVV. Use provider-hosted checkout/tokenization; minimize PCI scope.

## 3. Customer identity and consent (WF-003, WF-004, WF-030)
Identity states: PROVISIONAL → VERIFIED → MERGE_REVIEW → MERGED (with recoverable audit) or ARCHIVED.
Consent states are channel + purpose specific: UNKNOWN, OPTED_IN, OPTED_OUT, EXPIRED/REQUIRES_RECONFIRMATION.
Rules:
- Phone/email is a matching signal, not sole proof of identity; shared family numbers and changed numbers are possible.
- Identity merge requires deterministic evidence and authorized review; never merge by name similarity.
- Record purpose, channel, wording/template version, source, timestamp, actor, evidence and withdrawal.
- Operational booking updates and promotional marketing are separate purposes.
- Re-check consent and suppression at send time; queued job is not consent.
- Customer correction/export/erase request has identity verification, lawful retention exception and processor propagation workflow.

## 4. Inventory movement lifecycle (WF-017, WF-018)
Stock movements: RECEIVED, CONSUMED, RETURNED, WASTED, TRANSFERRED (future only if needed), COUNT_ADJUSTMENT, REVERSAL.
Rules:
- On-hand quantity is derived from immutable movements or maintained with transactionally consistent balance.
- Every movement has item, unit, quantity, cost basis where available, source, actor, time and reason.
- Negative stock behavior is owner policy: default block for controlled consumables; manager override only with reason and audit if approved.
- Stock count records observed quantity and variance; adjustment is a separate movement, never overwrite.
- Purchase order, goods receipt and supplier invoice are separate records; partial delivery and returns supported.
- Reorder suggestions are recommendations; purchasing requires approval.

## 5. Outbound communication lifecycle (WF-019, WF-020, WF-023)
States: DRAFT → REVIEW_REQUIRED → APPROVED → SCHEDULED → QUEUED → SENDING → SENT / PARTIALLY_SENT / FAILED / CANCELLED / SUPPRESSED.
Rules:
- Revalidate recipient, consent, purpose, channel, template, quiet hours, frequency cap and suppression immediately before send.
- Per-recipient/channel idempotency key; store provider message ID and delivery status separately from send attempt.
- Multi-channel campaign results are per-channel and per-recipient; partial success is not all-success.
- Retry only transient errors with bounded backoff; permanent invalid recipient/template errors fail without endless retry.
- Kill switch pauses future dispatch; cancellation cannot claim to recall a message already accepted by provider.
- Human approval required for promotional campaigns and public social publishing unless owner-approved bounded policy exists.

## 6. AI action lifecycle (WF-026, WF-027)
States: DRAFTED → POLICY_CHECKED → AWAITING_APPROVAL → APPROVED → EXECUTING → VERIFIED / FAILED / EXPIRED / REVOKED.
Rules:
- Model output is an untrusted proposal, not an executable command.
- Tool allowlist, typed schema, actor permission, object scope, business policy, freshness and idempotency are checked server-side.
- Approval is action-specific, time-bound and bound to exact parameters/preview; edits invalidate approval.
- Sensitive actions (money, price, policy, deletion, permissions, payroll, purchase, public spend/publishing) require explicit human approval and may remain prohibited.
- After execution, read back authoritative state and provider result. Unknown result is not success.
- Audit prompt/model/version, retrieved evidence IDs, tool, parameters hash, actor, approver, policy result, execution and verification; redact sensitive content.

## 7. Resource and service session lifecycle (WF-010, WF-011, WF-012, WF-035)
Resource states: AVAILABLE, RESERVED, IN_USE, CLEANING, MAINTENANCE, BLOCKED.
Session states: NOT_STARTED, READY_CHECK, IN_PROGRESS, PAUSED, COMPLETED, ABORTED, INCIDENT_REVIEW.
Rules:
- Resource becomes unavailable during cleaning/maintenance and blocks new allocation.
- Staff must have required skills and be on approved shift.
- Service checklist must not collect diagnosis or unnecessary health data; any treatment suitability/contraindication is referred to qualified staff and approved policy.
- Pause/abort/incident records include actor, time, reason and escalation; no silent completion.
- Room turnover checklist completion is required before next booking can use the resource.

## 8. Cross-workflow event contract
Every event includes event ID, event type, schema version, occurred/recorded timestamps, actor type/ID, aggregate ID/version, correlation ID, causation ID and minimal payload. Events are immutable. Consumers deduplicate by event ID and handle out-of-order delivery through aggregate version or reconciliation.

## 9. Critical test scenarios
- Two concurrent bookings for overlapping staff/room/equipment: exactly one succeeds.
- Hold expires while payment is pending: explicit reconciliation, no orphaned paid/unconfirmed booking.
- Customer reschedule races with staff cancellation: one valid transition, no double allocation.
- Browser closes after provider capture: reconciliation finds capture; retry does not double-charge.
- Duplicate/out-of-order webhook: one state transition and one ledger effect.
- Refund timeout: unknown state resolved by provider query; no duplicate refund.
- Customer opts out while campaign queued: no dispatch.
- Worker crashes after provider accepts message: provider status reconciled before retry.
- Two services consume last stock simultaneously: invariant prevents silent oversell.
- AI prompt injection requests unauthorized refund/export: policy denies; no side effect.
- Permission revoked after UI loaded: command is denied server-side.
- Restore backup: booking/payment/ledger invariants and event replay reconcile.

## 10. Owner decisions still required
Exact booking statuses customer should see; hold duration; deposit requirement; cancellation/no-show/late-arrival/refund policy; buffer rules; resource override policy; consent wording and channels; stock negative/override policy; refund thresholds; approved automation tiers; AI action approval scope.
