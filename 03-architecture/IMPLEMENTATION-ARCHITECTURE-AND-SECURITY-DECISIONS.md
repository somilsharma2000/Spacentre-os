# Implementation Architecture & Security Decisions

**Status:** Binding implementation baseline for Muse, subject to an ADR if a real technical blocker is evidenced. This is a single-business production system, not multi-tenant SaaS.

## 1. Product boundary

Build one secure operational system for Black Scissor Spa:
- Public website and customer enquiry/booking entry.
- Private staff/admin application.
- Backend domain API and background processing.
- One canonical transactional database.
- Controlled integrations and AI assistance only after core workflows are reliable.

Do not create separate duplicated databases or business logic in frontend and backend. The browser is never the authority for price, availability, permission, payment state or staff qualification.

## 2. Target architecture

Use a modular monolith first:
- **Web:** existing Next.js App Router + React + TypeScript application.
- **API:** NestJS + Fastify, REST under `/api/v1`, OpenAPI generated from DTOs.
- **Database:** PostgreSQL as the transactional source of truth.
- **ORM/migrations:** Prisma with committed, reviewed migrations; use raw SQL only where required for PostgreSQL constraints/locking and document why.
- **Background work:** transactional outbox + worker. Add Redis/BullMQ only if hosting/operational assessment confirms the need; never make a queue the source of truth.
- **Files:** private S3-compatible object storage; signed, short-lived access; malware/type/size checks on uploads.
- **Authentication:** use a maintained authentication library/provider integrated with server-side sessions; do not invent password hashing, token signing or MFA cryptography. Muse must compare supported options for NestJS + Next.js and record the selected package/version and threat-model rationale before implementation.
- **Observability:** structured redacted logs, error monitoring, health/readiness endpoints, metrics for queue and booking failures.
- **Environments:** local, staging and production separated. No production credentials in repository or preview builds.

Keep deployment/database/auth vendor choices configurable through environment variables and adapters. Do not create paid accounts or connect live providers without owner approval.

## 3. Repository and route boundaries

Current route move completed in this branch:
- Admin preview shell moved from `app/page.tsx` to `app/admin/page.tsx`.
- `app/page.tsx` removed so Muse can build the public website at `/` without inheriting the admin shell.
- Existing shell remains explicitly preview-only and has no authentication or live data.

Required route groups:
- Public: `/`, `/services`, `/services/[slug]`, `/about`, `/gallery`, `/contact`, `/book`, `/privacy`, `/terms`.
- Private application: `/admin`, `/admin/appointments`, `/admin/customers`, `/admin/leads`, `/admin/services`, `/admin/staff`, `/admin/rooms`, `/admin/inventory`, `/admin/pos`, `/admin/finance`, `/admin/marketing`, `/admin/reports`, `/admin/settings`.
- Auth: `/login`, `/forgot-password`, `/reset-password`, and MFA challenge/recovery routes as required by chosen auth implementation.
- API: `/api/v1/*` (or a separately deployed NestJS API origin).

Route protection must be enforced server-side in API guards and server layouts/middleware as defence in depth. Hiding navigation is not authorization. Public website pages must be indexable where appropriate; admin/auth routes must be noindex and inaccessible without a valid session.

## 4. Identity, roles and permissions

Initial roles:
1. **Owner** — full business authority, financial visibility, staff/admin management, sensitive settings, approvals and integrations.
2. **Manager** — day-to-day operations and approved business reports; no owner-only security, payout, credential or integration-secret controls.
3. **Front Desk** — customer lookup, lead handling, booking, check-in, checkout initiation and permitted customer communication; no unrestricted finance exports or staff private records.
4. **Therapist/Service Staff** — own schedule, assigned appointments, service checklists and minimum necessary customer notes; no other staff HR/finance or bulk customer exports.
5. **Inventory/Finance operator** — narrowly scoped stock or finance tasks, only if owner actually assigns these duties; permissions separated by domain.

Implement permissions as explicit action/resource pairs (e.g. `appointment.read`, `appointment.create`, `appointment.reschedule`, `payment.refund.approve`, `staff.credential.verify`, `report.finance.read`). Deny by default. Enforce server-side, including record-level scope. Do not rely on role-name checks scattered through UI.

Security requirements:
- MFA mandatory for Owner and privileged Manager accounts; require step-up authentication for refunds, exports, permission changes and integration credential actions.
- Secure, HttpOnly, SameSite cookies; CSRF protection for cookie-authenticated mutations; rotate sessions on login/privilege change; revoke on logout, password reset, staff offboarding and suspected compromise.
- Rate limit login, password reset, public enquiry and booking endpoints; generic auth errors; credential stuffing protections.
- Password reset tokens single-use, short-lived and stored hashed.
- No shared staff accounts. Invite-based provisioning; owner/authorized manager approval; no public staff registration.
- Audit login, failed privileged access, role/permission changes, customer data access/export, booking overrides, price changes, refunds, credential verification and integration actions.
- Secrets only in managed secret storage/environment; redact tokens, passwords, payment details and sensitive customer data from logs.
- Backups encrypted; test restore; define retention and deletion/anonymization policies before production.

## 5. Core data domains

At minimum implement normalized entities and foreign keys for:
- Identity: User, Role, Permission, UserRole, RolePermission, Session, MFA, Invitation, AuditEvent.
- Business config: BusinessProfile, BusinessHours, Holiday/Closure, PolicyVersion, TaxConfiguration.
- Catalog: Service, ServiceVariant, ServicePriceVersion, AddOn, ServiceResourceRequirement.
- Customers/CRM: Customer, ContactPoint, ConsentRecord, Lead, LeadActivity, LeadAssignment, FollowUpTask, CustomerTag, CustomerNote.
- Workforce: StaffMember, StaffProfile, StaffSkill, StaffCredential, CredentialEvidence, CredentialReview, Shift, Break, LeaveRequest, AttendanceEvent, CommissionRule.
- Resources: Room, Equipment, ResourceCapability, ResourceBlock, CleaningTask, MaintenanceTicket.
- Scheduling: Appointment, AppointmentItem, BookingHold, AvailabilitySlot (derived, not authoritative), AppointmentResource, WaitlistEntry, CheckIn, ServiceSession, BookingChange.
- Commercial: Cart, Invoice, InvoiceLine, Payment, PaymentAttempt, Refund, CashSession, CashMovement, DailyClose.
- Inventory: InventoryItem, SKU, StockLocation, StockMovement, Supplier, PurchaseOrder, GoodsReceipt, StockCount, ConsumptionRecord.
- Growth: Campaign, ContentAsset, AssetRights, ContentPost, Approval, PublishJob, ReviewRecord, AttributionTouch.
- Platform: IntegrationConnection, WebhookInboxEvent, OutboxEvent, JobExecution, AIActionDraft, AIApproval, AIExecution.

Use UUID/ULID IDs, integer minor units for money, ISO currency, UTC timestamps plus IANA business timezone, explicit status enums, created/updated timestamps and actor IDs. Financial and stock movements are append-only; corrections are reversal/adjustment entries. Store PII minimally and classify fields.

## 6. Booking correctness is critical

Availability must be calculated on the server using:
- Business hours/closures and service duration + setup/cleanup buffers.
- Staff active status, skill verification, shift, breaks and leave.
- Room/equipment requirements, availability and maintenance/cleaning blocks.
- Existing confirmed appointments and unexpired holds.
- Booking policy, lead time, cutoff, cancellation and reschedule rules.

Booking creation must be transactional and concurrency-safe. Use database constraints/locking to prevent overlapping allocations. A displayed slot is advisory until server confirms the hold. Use idempotency keys for create/reschedule/payment commands. Hold expiry must be enforced server-side. Timezone and daylight-saving edge cases must be tested.

Suggested appointment lifecycle:
`requested → held → pending_confirmation → confirmed → checked_in → in_service → completed`.
Alternates: `declined`, `expired`, `cancelled`, `no_show`, `reschedule_pending`. Record actor, reason and immutable transition history. Never silently overwrite a booking.

## 7. Staff verification and service eligibility

A staff profile is not proof of qualification. Model:
- Skills/services the staff member is permitted to perform.
- Credential type, issuer, identifier (restricted), issue/expiry dates and evidence file reference.
- Review state: `not_submitted`, `pending_review`, `verified`, `rejected`, `expired`, `revoked`.
- Reviewer, review timestamp, reason, evidence hash and audit event.

Only an authorized reviewer may mark a credential verified. Do not claim a credential is legally recognized unless the evidence and applicable requirements have been checked. Expired/revoked credentials must block assignment to restricted services. Do not collect Aadhaar or unnecessary sensitive identity documents by default. Staff must never self-approve their own credentials.

## 8. API and integration rules

- Version all endpoints under `/api/v1`; validate inputs with DTOs; consistent error envelope and correlation ID.
- Domain services own business rules; controllers are thin.
- Enforce authorization in every endpoint and test IDOR/resource-scope attacks.
- Webhooks: signature verification, timestamp/replay protection, idempotent inbox, retry and dead-letter handling.
- Outbound work via transactional outbox; never send a confirmation before the transaction commits.
- External provider adapters must have explicit capability matrix, health state, disconnect/revoke and reconciliation behavior.
- Payment card data must be handled by a PCI-compliant provider; never store PAN/CVV.
- WhatsApp/SMS/email require opt-in, opt-out, template/policy controls and delivery status.
- Google reviews: use permitted APIs/links; never fabricate, gate or incentivize only positive reviews.

## 9. AI boundaries

AI is advisory and permission-aware. It may summarize, draft, classify and recommend. It cannot independently:
- Confirm/cancel bookings outside deterministic rules.
- Change prices, discounts, staff qualification or permissions.
- Issue refunds, move money, publish content, send bulk campaigns or connect providers.
- Read data beyond the current user's authorization.
All consequential actions require deterministic validation and, where specified, human approval. Store prompt/tool version, actor, inputs/outputs references, approval and execution result with privacy minimization. Defend against prompt injection in customer messages, uploaded files and web content.

## 10. Required engineering gates

- Real lockfile committed; CI uses reproducible install (`npm ci` if npm is retained).
- Unit tests for domain rules; integration tests against real PostgreSQL; E2E tests for role journeys.
- Security tests: auth, CSRF, IDOR, RBAC, rate limits, upload validation, secret/log leakage and webhook replay.
- Booking concurrency tests prove no double booking under simultaneous requests.
- Migration forward/rollback or documented safe-forward recovery; backup/restore drill.
- Accessibility WCAG 2.2 AA target; responsive 360/390/430/tablet/desktop; performance budgets measured.
- No feature marked complete without test evidence and observable failure/empty/loading states.
- Keep secrets and real customer/staff data out of Git, fixtures, screenshots and logs.

## 11. Decisions Muse must research and record, not guess

Before selecting auth library, hosting, Postgres provider, object storage, queue, email/SMS/WhatsApp, payment, monitoring or analytics provider: compare security, India data/privacy implications, cost, operational burden, vendor lock-in and local developer support. Recommend one default with rationale and alternatives; do not create accounts or connect paid/live providers. Owner approval is required for spend and live integrations.
