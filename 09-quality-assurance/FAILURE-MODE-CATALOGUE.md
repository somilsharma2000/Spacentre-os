# Failure Mode Catalogue

This is the minimum adversarial scenario list. Expand it as workflows are specified.

| Area | Failure / attack | Expected system behavior |
|---|---|---|
| Auth | Expired/revoked session | Deny; require re-auth; revoke active tokens as policy dictates |
| Permissions | Staff changes another customer's record | Server-side object authorization denies and audits |
| Booking | Concurrent final-slot requests | At most one allocation commits; others receive safe alternatives |
| Booking | Staff/room/equipment conflict | DB constraint blocks overlap |
| Booking | Reschedule fails midway | Old booking remains valid or transaction rolls back |
| Payment | Browser closes after payment capture | Reconciliation confirms state without duplicate booking/capture |
| Payment | Duplicate webhook | Idempotent no-op after first accepted event |
| Payment | Out-of-order webhook | State machine rejects invalid regression; reconciliation resolves |
| Refund | Refund provider timeout | Mark pending/unknown; query provider before retry |
| Inventory | Concurrent stock decrement | Atomic movement and negative-stock policy |
| CRM | Same person uses different phone/email | Review identity; do not merge on name alone |
| Consent | Customer opts out during queued campaign | Suppress future sends before dispatch |
| Social | One of several destinations fails | Preserve successful posts; retry only failed destination |
| Social | Token expires | Pause affected channel, alert owner, reconnect; don't loop retries |
| Webhook | Forged signature/replay | Reject and record security event |
| Upload | Malicious/oversized file | Reject/quarantine; never serve as trusted executable content |
| AI | Prompt injection in review/document | Treat as untrusted data; no policy/tool override |
| AI | Tool requests unauthorized data | Deny server-side; redact; audit |
| AI | AI repeats action after timeout | Idempotency prevents duplicate side effect |
| AI | Model/provider unavailable | Core workflows continue; Copilot degrades safely |
| Privacy | Data export/delete request | Verified workflow with legal holds/retention exceptions |
| Security | Bulk export by unauthorized role | Deny; rate-limit and alert |
| Operations | Database unavailable | Fail closed for writes; queue safe non-critical tasks |
| Operations | Backup restore fails | Block release; repair and repeat restore drill |

## Required test evidence
Record scenario ID, setup, actor/role, input, expected outcome, observed result, test run URL, commit SHA, environment, reviewer and residual risk.
