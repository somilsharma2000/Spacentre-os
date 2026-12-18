# Integration Hub, Provider Governance & Two-Way Synchronization Specification

**Product:** Black Scissor Spa OS  
**Status:** Capability design only. No external provider is connected until owner-authorized credentials/scopes and live health checks are verified.

## 1. Product placement
All integrations are managed from **Admin Panel → Administration → Settings → Integrations**. Super Admin only. The website may show customer-facing booking/review experiences but must not hold provider credentials or manage integration secrets.

## 2. Integration catalogue

| Category | Candidate provider/capability | Purpose | Direction | Status/gate |
|---|---|---|---|---|
| Google Business Profile | GBP APIs / approved provider | Profile facts, posts, insights, reviews where permitted | Read/write where API supports | Owner access, API eligibility, scopes and policy review |
| Google Reviews | GBP API or compliant review link/embed | Display sourced reviews, monitor/respond where allowed | Read and permitted reply | Never scrape Maps HTML; API availability/quotas/terms verified first |
| Google Maps | Maps link/embed/Places where justified | Directions/location | Mostly read | Publish only after map pin/address verified; key restrictions/cost approval |
| Google Search Console | Search performance/indexing | Read | Owner verified property and scopes |
| Google Analytics | Consent-aware web funnel | Website → analytics; reports → OS | Consent, retention and PII controls |
| Meta Facebook Pages | Publishing/insights/messages where eligible | Read/write limited | Professional Page role, app review and permissions |
| Instagram Professional | Publishing/insights/messages where eligible | Read/write limited | Professional account, Meta review/scopes/format limits |
| WhatsApp Business Platform | Customer transactional/support messaging | Both ways | Opt-in, templates, webhooks, service window and pricing |
| SMS | OTP/transactional reminders | Outbound + delivery callbacks | DLT/India sender/template compliance and provider approval |
| Email | Transactional and support | Both ways | SPF/DKIM/DMARC, bounce/unsubscribe and provider costs |
| Telephony/voice | Inbound call logs/callback/voice AI | Both ways | Carrier routing, recording consent, number ownership, fallback |
| Payments | UPI/cards/payment links/provider | Both ways | PCI scope, webhook verification, settlement and refund approvals |
| Calendar | Staff availability export/import only if chosen | Both ways limited | Explicit field ownership; prevent external calendar becoming booking source |
| Accounting/CA export | Ledger/tax reports | Mostly outbound | CA-approved format and reconciliation |
| Cloud storage | Approved brand/media files | Both ways limited | Access policy, signed URLs, retention and deletion |
| Maps/Business listing | NAP and profile consistency | OS → provider | Owner-approved facts only |

The above are candidates, not selected vendors or verified capabilities. Research current official provider documentation before implementation.

## 3. Integration connection lifecycle
Planned → Owner approved → OAuth/credential setup → Scope verified → Webhook/callback verified → Initial sync → Reconciliation → Healthy/Connected → Degraded → Reconnect/Revoked/Disconnected.

Connected badge requires:
- Account identity confirmed.
- Required scopes granted and least-privilege documented.
- Token stored in managed secret vault, never Git or frontend.
- Callback/webhook signature and replay protections validated.
- Initial sync and reconciliation completed.
- Live health check succeeds.
- Last success timestamp and error/lag telemetry visible.
- Disconnect/revoke and data retention behavior tested.

## 4. Two-way sync architecture
- The Spa OS backend remains the source of truth for customers, services, prices, bookings, payments, packages, staff and inventory unless a signed decision assigns a specific field to an external source.
- Website and admin are first-party clients of the same backend; they must not independently synchronize separate booking/customer databases.
- Each provider adapter declares capabilities, data fields, direction, ownership, scopes, limits, webhook support, retry semantics and deletion propagation.
- Use IntegrationAccount, CredentialReference, SyncCursor, SyncRun, WebhookInbox, OutboxEvent, ExternalObjectMap, ConflictRecord and ProviderHealth records.
- Outbound: domain transaction + outbox → adapter → provider → provider acknowledgement → sync ledger.
- Inbound: signed webhook/poll → inbox dedupe → normalize → validate ownership/version → domain command → audit → reconciliation.
- Use idempotency keys and external event IDs; handle duplicates, delayed and out-of-order events.
- Use field-level ownership and conflict policy: OS wins for canonical business records; external data may update only explicitly allowed fields. Conflicts enter review queue; no silent last-write-wins for bookings, money or consent.
- Deletion/opt-out/revocation propagates immediately where legally and technically possible; record provider deletion result and exceptions.
- Retry transient failures with exponential backoff/jitter; DLQ poison messages; bounded replay; rate limit and circuit breaker.
- Scheduled reconciliation compares local/external IDs, status, totals and timestamps; discrepancies become actionable exceptions.
- Show per-integration health, last sync, lag, records synced, errors, scopes, cost/limits, retry and disconnect controls.

## 5. Admin Integration Settings UX
Tabs/sections:
1. Overview: Connected / Needs attention / Planned; provider health and last sync.
2. Directory: categories, purpose, prerequisites, cost/limits, capabilities and status.
3. Connect: owner authorization, requested scopes, data access explanation and approval.
4. Field mapping: canonical field, external field, direction, transformation, conflict policy and PII classification.
5. Sync: initial sync, schedule, cursor, lag, run history, retry/replay and reconciliation.
6. Webhooks: endpoint status, signature validation, event types and delivery health (never expose secrets).
7. Permissions: allowed roles, scopes, service identities and access review.
8. Costs/limits: estimated/current usage, quotas, billing alerts and owner spend cap.
9. Disconnect: revoke token, disable jobs, handle cached data, retention/deletion, verify no future calls.
10. Audit: who connected/changed scopes/mappings/retried/disconnected and when.

## 6. Google Business Profile and reviews
- Owner must verify profile ownership and exact business entity/location before connection.
- Read profile facts/reviews only through current official API capability or compliant provider. Do not scrape Google Maps/Business Profile pages.
- Review display includes source attribution and compliant link; obey current API terms, caching/display limits and attribution requirements.
- Review reply is a draft for human approval; never auto-reply by default.
- Review requests go to genuine customers under compliant platform policy; no incentives, gating or suppression of negative experiences.
- If API is unavailable or access not approved, provide a button to the official review profile and a manual response workflow. Never label this as live synced.
- Do not invent rating/count/review content.

## 7. Provider-specific safety and resilience
- Payment: unknown status after timeout must reconcile before retry; never duplicate charge/refund.
- Messaging: current consent and suppression checked at dispatch; delivery state only from provider evidence.
- Meta: permissions/app review/account type and content format constraints checked at implementation.
- Google: API availability, quota, user consent, ownership and data display terms checked at implementation.
- Telephony: routing, call recording notice/consent, emergency escalation and human fallback tested.
- Calendar: external busy blocks may inform availability but never bypass server booking transaction.
- Analytics: consent and data minimization; no raw PII.
- All adapters can be disabled without breaking core booking/POS/operations.

## 8. Acceptance tests
OAuth denial/expiry/revocation; missing scopes; invalid signature; replay; duplicate and out-of-order webhook; provider 429/5xx; timeout with unknown result; partial sync; cursor reset; conflict; deletion/opt-out propagation; reconciliation mismatch; DLQ/replay; disconnect; cost cap; unauthorized admin; secret scan. Test both directions for every integration declared bidirectional.
