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
