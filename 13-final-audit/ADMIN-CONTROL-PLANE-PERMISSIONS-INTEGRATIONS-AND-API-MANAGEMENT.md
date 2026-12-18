# Admin Control Plane, Permissions & Integration Management Specification

**Status:** Binding target specification; not yet implemented or verified in runtime.  
**Product:** Black Scissor Spa OS — dedicated single-business deployment.  
**Purpose:** The owner must be able to operate and configure the business from the authenticated Admin Settings area without editing code for normal business configuration, user access, provider connections, API/webhook setup, templates, automations and feature controls.

## 1. Non-negotiable product rule

Build one coherent **Admin Control Plane** under `/admin/settings`. It manages configuration; domain services remain the source of truth and enforce every rule server-side. Hiding a button is not authorization. Every read/write must be authorized on the server and audited.

“Manage everything from Admin” means:
- Manage business configuration and operational policies.
- Add/deactivate users, assign built-in roles and create carefully bounded custom roles.
- View/edit integration configuration, connect/disconnect providers, test health, rotate credentials, view sync/webhook history and retry safe failures.
- Register and revoke application API credentials, configure webhook endpoints/subscriptions, inspect delivery attempts and rotate signing secrets.
- Manage notification templates, consent rules, automation definitions, feature flags and approval thresholds.
- See status, errors, usage, limits, last successful sync, next scheduled run and responsible owner.

It does **not** mean exposing raw infrastructure secrets, database credentials, arbitrary shell access, unrestricted SQL, unrestricted code execution, bypassing provider OAuth, or changing deployment/network/database infrastructure from a public admin page. Those remain platform/operator responsibilities.

## 2. Navigation and screens

Create a role-aware Settings area with these sections:

1. **Business profile** — legal/display name, address, timezone (IANA), locale, currency, contact channels, opening hours, holidays, booking lead time, buffers and operational defaults. Unknown values stay Draft/Not configured.
2. **Services & pricing** — service catalogue, variants, duration, cleanup/setup buffers, capacity/resource requirements, price versions, tax category, add-ons, active dates. Changes are versioned and do not rewrite historical invoices/bookings.
3. **Team & access** — users, invitations, status, MFA status, role assignments, custom role builder, permission simulator, session revocation and access review.
4. **Roles & permissions** — built-in role templates, custom roles, resource/action matrix, scoped access, approval boundaries and effective-permission preview.
5. **Integrations** — provider catalogue grouped by category; connection wizard; status/health; capabilities; scopes; credential metadata; test connection; sync settings; webhook status; disconnect/reconnect; event history; retry/reconcile.
6. **API & webhooks** — internal API documentation link, API client credentials, scopes, expiry, last-used metadata, IP allowlist where appropriate, webhook endpoints, event subscriptions, signing secret rotation, delivery logs and replay.
7. **Notifications & templates** — email/SMS/WhatsApp templates, variables/schema preview, language, purpose, channel, consent category, quiet hours, fallback and delivery status. Marketing and transactional purposes must remain distinct.
8. **Automations** — trigger, conditions, actions, schedule, timezone, quiet hours, approval requirement, idempotency key, retry policy, pause/resume, execution history and DLQ.
9. **AI controls** — enabled capabilities, allowed tools, per-tool permissions, data sources, retrieval scope, budget/usage limits, approval thresholds, prompt/version history, evaluation results and kill switch. AI cannot override domain authorization.
10. **Security & privacy** — password/MFA policy, active sessions, audit log, retention schedule, consent evidence, privacy requests, export/deletion workflow and security alerts.
11. **Approvals** — pending high-risk changes and actions, requester, reason, evidence, diff, approver, expiry and immutable decision history.
12. **System health** — app/worker/database/provider health, queue depth, failed jobs, webhook lag, scheduled jobs, backup/restore evidence, error rate and incident log. Never display “healthy” without a fresh successful probe.
13. **Feature management** — feature flags by environment and role, staged rollout, emergency kill switch, owner and expiry. Flags must not be used as a substitute for authorization.
14. **Audit & activity** — searchable actor/action/resource/time/result, correlation ID, before/after diff with sensitive values redacted, export subject to permission.

Every screen must have loading, empty, permission-denied, stale-data, validation-error, provider-unavailable and success states. Destructive actions require clear confirmation and a reason. No fake connected states or success toasts before durable server confirmation.

## 3. Permission model

Use server-side RBAC with optional resource/record attributes (RBAC + constrained ABAC). Deny by default. Separate permissions by action, not just page:
- `view`, `create`, `update`, `deactivate`, `delete` (only where safe), `approve`, `export`, `reveal_secret` (normally not granted), `manage_credentials`, `retry`, `replay`, `publish`, `refund`, `reconcile`, `manage_roles`.

Seed role templates (owner may rename but not silently widen):
- **Owner:** all business permissions; high-risk actions still require step-up authentication and explicit confirmation; owner recovery path protected.
- **Spa manager:** daily operations, staff scheduling, service catalogue within approved price limits, inventory and operational reports; no owner transfer, secret reveal, unrestricted finance, role escalation or security policy weakening.
- **Reception:** leads/customers, availability, bookings, check-in/out and permitted payment collection; no refunds above configured threshold, exports, role management, integration credentials or sensitive staff data.
- **Therapist/staff:** own schedule and assigned appointments, minimum necessary customer/service instructions, service-session state and assigned checklists; no full CRM export, finance, pricing administration or other staff private data.
- **Finance:** invoices, payments, expenses, settlements, reconciliation and approved reports; no treatment notes, role administration or integration secret reveal.
- **Marketing:** consent-filtered audiences, approved campaigns/content and attribution; no raw payment data, sensitive customer notes or unrestricted customer export.
- **Technical operator:** system health, integration diagnostics and credential rotation within assigned scopes; no routine access to customer treatment notes or finance records.
- **Auditor/read-only:** scoped read-only access and audit exports; no mutations.

Custom roles:
- Owner-only creation/assignment of roles that include sensitive permissions.
- Prevent privilege escalation: an actor cannot grant permissions they do not hold; owner-only permissions cannot be delegated.
- Show effective permissions and conflicts before saving.
- Require re-authentication for role, MFA, integration credential, API key and security-policy changes.
- Two-person approval for configurable high-risk thresholds where a second eligible approver exists; never let requester approve own request.
- Protect against removing/demoting the last active owner; require recovery process.
- Permission changes take effect promptly; revoke sessions/tokens or re-check authorization on each request.
- Test direct API access for every denied permission, not only UI visibility.

## 4. Integration registry and lifecycle

Create a provider-neutral adapter contract. Each provider adapter declares:
- Stable provider key and display name; category; docs link; supported capabilities; required scopes; auth mode (OAuth2, API key, signed webhook, SMTP, etc.); regions; sandbox support; rate limits; webhook support; data categories; retry guidance; setup prerequisites.
- Health probe and meaningful health result.
- Capability operations with typed input/output schemas and provider error normalization.
- Webhook signature verification and event normalization.
- Sync cursor/checkpoint and reconciliation support where relevant.
- Disconnect/revoke behavior and data-retention implications.

Initial provider categories to design for (do not claim connected until authorized and verified):
- Payments: Indian payment gateway(s), cash/manual payment, refunds and settlement reconciliation.
- Messaging: transactional SMS, WhatsApp Business Platform, email provider.
- Identity/security: email delivery for invitations, MFA/OTP provider if selected.
- Calendar: optional calendar sync only after booking system is authoritative.
- Maps/local presence: Google Business Profile, Maps/place links, review workflows (respect platform API/policy).
- Analytics/ads: consent-aware analytics and ad conversion integrations.
- Social publishing: supported official APIs only; unsupported actions remain manual.
- Accounting/tax: export/integration only after CA/accounting workflow approval.
- Storage/media: object storage and image delivery.
- AI/voice: model provider, speech-to-text/text-to-speech/voice agent; disabled until data-processing and consent approvals.

Connection lifecycle:
`Not configured → Draft → Awaiting authorization → Connected → Degraded → Reauthorization required → Disconnecting → Disconnected`; terminal/error states include `Failed` and `Revoked`.
- Persist connection metadata, scopes, provider account identity (minimized), connected-by, timestamps, last health check and last successful operation.
- Never store plaintext API secrets in normal application tables or show them again after entry. Prefer managed secrets manager/KMS envelope encryption. If the chosen deployment has no managed vault, use a reviewed encrypted-secret adapter with a key outside the database and a documented rotation/recovery plan; never commit keys to Git or expose them to browser code.
- Browser submits a secret once over TLS to a server endpoint; server validates and stores encrypted; response returns only masked suffix/fingerprint and metadata.
- Separate credential read/use/rotate/delete permissions. Normal users cannot reveal plaintext credentials.
- OAuth uses state + PKCE, exact redirect URI allowlist, minimum scopes and token refresh locking. Never ask users to paste OAuth access tokens into chat.
- Test connection performs a harmless read-only provider operation. Distinguish “credentials accepted” from “webhook verified”, “sync healthy” and “end-to-end flow verified”.
- Disconnect revokes provider grants where supported, stops jobs, disables webhook processing, records evidence and retains business records according to policy.
- Provider outage must not break local core workflows; queue retryable outbound work and expose manual fallback.

## 5. API clients and webhooks

API credential controls:
- Issue separate credentials per integration/client/environment; show secret only once.
- Store only a strong hash for opaque API tokens where possible; never store raw token.
- Scope tokens to explicit operations and data; expiry required; last-used timestamp; revoke immediately; rotate with overlap window only when safe.
- Rate limits, quotas, request-size limits, IP restrictions where justified, audit, anomaly alerts and abuse lockout.
- Never use one global super-admin API key for all providers.
- Internal browser session auth must not be replaced by a long-lived API key.

Webhook controls:
- Outbound endpoint URL validation, HTTPS-only, DNS/IP protections against SSRF, block loopback/private/link-local/metadata IPs, revalidate redirects and DNS at dispatch.
- Secret-based HMAC signature with timestamp and event ID; constant-time verification; key rotation with bounded overlap.
- Delivery uses at-least-once semantics; consumers must deduplicate by event ID. Include event version, occurred-at, delivery ID, attempt and correlation ID.
- Exponential backoff with jitter, bounded attempts, DLQ, manual replay with idempotency guard.
- Inbound webhooks verify provider signatures before parsing/processing; persist raw minimal envelope, deduplicate provider event ID, acknowledge quickly, process asynchronously.
- Never expose webhook signing secrets in logs, UI after creation, traces or error payloads.

## 6. Configuration architecture

Separate configuration by type:
- **Business settings:** owner-editable, versioned, audited, validated; effective-dated where history matters.
- **Provider configuration:** connection metadata and encrypted credential references.
- **Runtime secrets:** external secret manager or encrypted server-only secret adapter; never browser-readable.
- **Feature flags:** environment-scoped, owner-controlled, auditable, expiry required for temporary flags.
- **Operational policies:** booking, cancellation, deposits, no-show, refund, consent, quiet hours and approval thresholds; effective-dated and versioned.
- **Infrastructure settings:** deployment, database, DNS, encryption root keys, network, backups and CI/CD remain outside ordinary admin settings.

All runtime modules read configuration through typed server-side configuration services, not direct environment-variable reads scattered throughout the code. Environment variables contain bootstrap references and deployment-level secrets only. Validate required configuration at startup and expose a redacted configuration status screen.

## 7. Data model additions (logical names; physical schema must be designed and migrated)

`IntegrationProvider`, `IntegrationCapability`, `IntegrationConnection`, `IntegrationCredentialRef`, `IntegrationHealthCheck`, `IntegrationSyncRun`, `IntegrationSyncCursor`, `IntegrationEventMapping`, `ApiClient`, `ApiCredential`, `ApiScope`, `WebhookEndpoint`, `WebhookSubscription`, `WebhookDelivery`, `WebhookInboxEvent`, `Role`, `Permission`, `RolePermission`, `UserRole`, `ApprovalPolicy`, `ApprovalRequest`, `FeatureFlag`, `BusinessSettingVersion`, `PolicyVersion`, `SecretReference`, `AuditEvent`.

Required constraints:
- Unique provider connection identity within this single business.
- Unique API token hash; revoked/expired tokens rejected.
- Webhook delivery idempotency by endpoint + event ID.
- Role assignment cannot create ownerless system.
- Versioned configuration retains historical effective values.
- Secret reference never contains secret plaintext.
- All mutation records include actor, timestamp, reason, correlation ID and outcome.

## 8. Operational safety and recovery

- Every provider operation has timeout, retry classification, circuit breaker/backoff and provider rate-limit handling.
- Do not retry non-idempotent payment/refund operations blindly. Unknown outcomes go to reconciliation.
- Show last successful sync, last attempted sync, next run, error category, provider request ID (redacted as needed) and remediation steps.
- Provide pause integration, disable one capability, revoke credential, disconnect provider and global outbound kill switch.
- Maintain an integration incident runbook and test restore/reconnect after credential rotation.
- Alert on credential expiry, repeated failures, webhook backlog, quota exhaustion, unexpected spend and stale health.
- Admin health checks must not expose secrets, PII or internal network topology.

## 9. Acceptance tests — must be automated

1. Unauthorized user cannot open settings APIs by guessing URLs.
2. Reception cannot assign roles, export all customers, reveal credentials or approve own refund.
3. Therapist can access only assigned appointments and minimum required customer data.
4. Owner can invite/deactivate users, configure business settings and manage integrations with step-up auth.
5. Custom role cannot grant a permission the actor lacks; last-owner lockout is prevented.
6. New API token is shown once, stored hashed, scoped, rate-limited, expiry enforced and revocable.
7. OAuth state/PKCE, redirect allowlist and minimum scopes are tested.
8. Invalid webhook signature is rejected; replayed event is deduplicated.
9. Outbound webhook SSRF attempts (localhost, private IP, metadata IP, DNS rebinding, redirect) are blocked.
10. Credential values never appear in API responses, browser bundles, logs, traces, audit diffs or error reports.
11. Integration health distinguishes configured, authorized, webhook verified and end-to-end verified.
12. Disconnect disables new jobs and preserves required financial/audit records.
13. Provider outage does not block local booking/front desk and produces recoverable queue state.
14. Retry/replay cannot duplicate payments, refunds, messages or stock movements.
15. Settings changes are versioned, audited and effective-dated; historical invoices retain their original snapshots.
16. Every integration has sandbox/contract tests or a documented reason why no sandbox exists.
17. Admin status becomes stale/unknown when health probes exceed freshness threshold; it never remains green indefinitely.

## 10. Build order and gates

A. Auth/session/MFA, permission registry, audit log and approval framework.  
B. Business configuration service and typed settings UI.  
C. Provider registry, secret adapter, health model and integration settings UI.  
D. API client/token issuance and webhook inbox/outbox.  
E. Notification/automation configuration.  
F. AI controls after the authorization and audit framework.  
G. Provider-by-provider implementation and live verification only after owner authorizes account connection.

Do not build a generic “API builder” that allows arbitrary URLs, headers, scripts or SQL from admin. Provide safe provider adapters and typed configuration. A new provider should be addable through a reviewed adapter + schema + tests, then configured by owner in Admin without code changes.

## 11. Verification language

Use separate states: `Not configured`, `Configured`, `Credentials accepted`, `Connected`, `Webhook verified`, `Sync verified`, `End-to-end verified`, `Degraded`, `Disconnected`. A green badge must name exactly what was tested and when. Never label an integration production-ready merely because credentials were saved.

## 12. Research basis

Design principles were checked against primary architecture/security guidance:
- Microsoft Azure Architecture Center, enterprise integration: HTTPS, OAuth/OIDC, RBAC, and keeping credentials out of source control with a secrets manager: https://learn.microsoft.com/azure/architecture/reference-architectures/enterprise-integration/
- Microsoft Azure Well-Architected identity/access: least privilege, carefully governed roles and conditional access: https://learn.microsoft.com/en-us/azure/well-architected/security/identity-access
- HashiCorp Well-Architected, control/management/data planes: separate operator configuration, execution and data flows: https://developer.hashicorp.com/well-architected-framework/design-resilient-systems/design-control-data-management-plane

These are architectural references, not proof of a chosen vendor, deployment or implementation.
