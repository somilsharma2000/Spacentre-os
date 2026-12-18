# Integration Strategy & Capability Matrix

Build provider adapters and an Integrations Hub. Do not display “Connected” until authorization, scopes and a live health check succeed.

| Integration | Intended use | Priority | Main constraints |
|---|---|---:|---|
| Instagram Professional | Publishing, insights, comments where permitted | P0 | Eligible professional accounts, Meta app review/scopes and format restrictions |
| Facebook Pages | Page publishing, insights, messages where permitted | P0 | Page roles, permissions and review |
| WhatsApp Business Platform | Owner Copilot and customer messaging | P0 | Opt-in, templates, 24-hour service window, webhooks, current pricing |
| Google Business Profile | Posts, reviews/replies, photos, insights | P0 | API onboarding/access, verified location and scopes |
| Payment gateway | Deposits, checkout, refunds and reconciliation | P0 | Merchant KYC, webhook security, fee schedule |
| Email/SMS | Confirmations and reminders | P1 | Sender/domain verification, consent, local rules and deliverability |
| LinkedIn | Company publishing/analytics | P2 | Product access approval and organization permissions |
| YouTube | Video publishing/analytics | P2 | OAuth, quota and upload policies |
| Pinterest | Pin publishing/analytics | P3 | App approval and scopes |
| TikTok | Publishing/analytics | P3 | App review/audit, creator consent and visibility restrictions |
| X | Publishing/analytics | P3 | Paid API access and variable pricing |

## Adapter contract
Each adapter must implement: connect/OAuth, callback validation, token encryption/rotation, scopes/capabilities, health check, disconnect/revoke, sync cursor, rate-limit handling, webhook verification, idempotency, retry/backoff, dead-letter queue, audit, usage/cost reporting and provider error mapping.

## Failure UX
Show per-channel outcomes (published, failed, pending, unsupported, approval-required). Retry only failed jobs; never duplicate successful posts. Provide manual fallback and clear reconnection steps.

## Owner setup
Actual account connections and API keys are owner-controlled later through the Integrations Hub. Use environment variable templates with placeholders only; never commit credentials.

## Placement and delivery timing

The Integrations Hub lives under **Administration > Settings > Integrations** and is visible to Super Admin (and only explicitly authorized administrators). It is not a separate product or a separate public navigation destination.

Build internal adapter contracts and provider capability boundaries as part of architecture, but defer owner credential entry, OAuth authorization and production account connections until the final integration phase. During earlier phases:
- Display provider as Planned / Not connected, never Connected.
- Do not request or store real credentials prematurely.
- Keep core booking, POS, customer records and operations usable without external providers.
- Show required permissions, data exchanged, expected cost/limits and disconnect/revocation behavior before connection.
- Mark a provider Connected only after OAuth/scopes, callback validation and live health check succeed.


## Integrations Hub implementation alignment
The single management surface is Administration → Settings → Integrations. Use `INTEGRATION-HUB-AND-TWO-WAY-SYNC-SPECIFICATION.md` as the detailed contract. Provider rows are Planned until owner authorizes account access. Every adapter must document scopes, data fields, sync direction, field ownership, webhook signature validation, idempotency, retry/DLQ, reconciliation, cost/limits and disconnect. Website and admin share backend domain services; do not create separate customer/booking sources. Google Reviews must be sourced through permitted official APIs or a compliant official review link/embed, never scraped. A connected badge requires verified live health.
