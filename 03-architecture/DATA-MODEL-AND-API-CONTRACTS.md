# Data Model & API Contract Blueprint

**Status:** Logical blueprint only. This is not a reviewed physical ERD, final schema or OpenAPI contract.

## Core entity groups

### Identity and governance
User, Role, Permission, RolePermission, UserRole, Session, MFAFactor, AccessReview, AuditEvent, ApprovalRequest, BusinessSetting.

### Customer and CRM
Customer, CustomerContact, CustomerIdentity, CustomerPreference, ConsentRecord, PrivacyRequest, Lead, LeadSource, LeadActivity, LeadAssignment, FollowUpTask, CustomerTag, CustomerNote.

### Catalog and scheduling
Service, ServiceVariant, ServicePriceVersion, ServiceAddon, ServiceRequirement, Staff, StaffSkill, StaffShift, StaffLeave, StaffCommissionRule, Room, Equipment, ResourceMaintenance, ResourceBlock, Appointment, AppointmentItem, AppointmentResource, BookingHold, WaitlistEntry, CheckIn, ServiceSession.

### Commercial and finance
Cart, Invoice, InvoiceLine, Payment, PaymentAttempt, Refund, Settlement, CashDrawer, DailyClose, LedgerAccount, LedgerEntry, LedgerMovement, Expense, TaxRuleVersion, Discount, Tip, Package, Membership, GiftCard, LoyaltyAccount, Entitlement, EntitlementMovement.

### Inventory and procurement
Product, SKU, StockLocation, StockBalance, StockMovement, StockCount, Supplier, PurchaseOrder, PurchaseOrderLine, GoodsReceipt, SupplierReturn, ConsumptionRecord.

### Marketing, content and communications
Campaign, CampaignAudience, CampaignEvent, AttributionTouch, ContentAsset, AssetRights, ContentPost, ChannelDestination, PublishJob, PublishResult, Conversation, Message, MessageTemplate, DeliveryAttempt, SuppressionRecord, Review, ReviewRequest.

### Automation, integrations and AI
AutomationDefinition, AutomationVersion, AutomationExecution, AutomationStep, ScheduledJob, IntegrationConnection, IntegrationCredentialReference, WebhookInboxEvent, ProviderSyncCursor, AIToolDefinition, AIActionDraft, AIApproval, AIExecution, AIEvaluation.

## Universal data rules
- Use opaque UUID/ULID identifiers; do not expose sequential internal IDs.
- Money uses integer minor units or exact decimal plus ISO currency; never floating point.
- Store UTC instants and retain the configured IANA business timezone for local rules.
- Record consent purpose, channel, source, timestamp and notice/template version.
- State transitions record actor/system, timestamp, old/new state and reason where applicable.
- Provider IDs are separate from internal IDs.
- PII fields require classification, access policy, retention and encryption requirements.
- Financial and stock movements are append-only; corrections use reversal/adjustment entries.
- Define privacy erasure/anonymization behavior and legal-hold exceptions before production.

## Required API families
- /api/v1/auth, /users, /roles, /permissions
- /api/v1/customers, /leads, /follow-ups
- /api/v1/services, /staff, /resources, /availability
- /api/v1/booking-holds, /appointments, /waitlist
- /api/v1/check-ins, /service-sessions
- /api/v1/carts, /invoices, /payments, /refunds, /settlements, /daily-closes
- /api/v1/packages, /memberships, /gift-cards, /loyalty
- /api/v1/products, /stock-movements, /suppliers, /purchase-orders
- /api/v1/campaigns, /content, /publish-jobs, /reviews
- /api/v1/conversations, /messages, /communication-preferences
- /api/v1/automations, /automation-executions
- /api/v1/integrations, /webhooks
- /api/v1/approvals, /ai/actions
- /api/v1/reports, /audit-events, /system/health

## Endpoint contract template
Every endpoint must specify purpose, actor, exact permission, method/path/version, request/response schema, validation, transaction boundary, concurrency/idempotency, audit event, emitted events, errors/retryability, rate limits, PII classification and tests.

## State machines to implement and test
- Appointment: Draft -> Held -> PendingDeposit (if configured) -> Confirmed -> CheckedIn -> InService -> Completed. Exceptions: Expired, Cancelled, NoShow, ReschedulePending, PaymentException.
- Payment: Created -> RequiresAction -> Authorized -> Captured -> PartiallyRefunded/Refunded. Exceptions: Failed, Disputed, ReconciliationRequired.
- Refund: Requested -> Approved (if policy requires) -> Submitted -> Succeeded/Failed/UnknownNeedsReconciliation.
- Publish destination: Draft -> AwaitingApproval -> Scheduled -> Queued -> Publishing -> Published. Exceptions: Failed, Unsupported, ApprovalRequired, Cancelled.
- Automation: Pending -> Claimed -> Running -> Succeeded. Exceptions: RetryScheduled, Failed, DeadLetter, Cancelled, Skipped.

## Critical invariants
- No appointment confirmation without all required staff/resources and policy validation.
- One provider event cannot create duplicate payment or ledger movement.
- Refund total cannot exceed refundable captured amount.
- Entitlement cannot go below zero unless an approved credit policy allows it.
- Marketing suppression is checked at dispatch time, not only at campaign creation.
- A successful social destination is never republished during a retry of another destination.
- Expired worker leases can be reclaimed safely without duplicate side effects.

## Required before coding dependent modules
Reviewed ERD with cardinality/indexes; data dictionary and PII classification; OpenAPI with examples/error catalogue; event/outbox catalogue; state diagrams; migration strategy; seed-data policy; permission-to-endpoint matrix.

## Lead lifecycle, communications and analytics data-model additions

The following are logical entities only; physical schema, cardinalities, indexes, retention and migration design still require review:
- Lead, LeadSource, LeadAssignment, LeadStageHistory, LeadActivity, LeadQualification, LeadLossReason.
- ContactPoint, ContactPreference, ConsentRecord, ConsentEvidence, SuppressionEntry, CommunicationPolicyVersion.
- CallEvent, CallDisposition, CallRecordingReference, CallTranscriptReference, CallbackTask.
- FollowUpTask, FollowUpAttempt, FollowUpPolicyVersion, SLAClock, EscalationEvent.
- Conversation, ConversationParticipant, Message, MessageTemplateVersion, MessageDeliveryEvent, ChannelAccount.
- Offer, OfferEligibilityRule, OfferRedemption, Campaign, CampaignAudienceSnapshot, CampaignApproval.
- ReviewRequest, CustomerFeedback, PublicReviewReference, Complaint, ComplaintResolution.
- WebAnalyticsEvent (first-party minimal event), AttributionTouch, UTMRecord, ClickIdentifier, AnalyticsDestination, EventSchemaVersion, ConsentCategory.
- ResearchFinding, Recommendation, ImprovementExperiment, RecommendationOutcome.
- Reminder, RecurrenceRule, NotificationPreference, QuietHoursPolicy.

### Data invariants
- A lead is not a customer conversion until linked to a confirmed appointment or other owner-defined conversion event.
- One external call/message/webhook event ID cannot create duplicate activity, task, message or payment.
- Consent is scoped by contact point + channel + purpose + evidence/version; one channel opt-out must suppress that channel immediately.
- Marketing dispatch checks current consent and suppression at send time, not only at campaign creation.
- A booking/cancellation/customer reply invalidates obsolete follow-up tasks.
- Message status advances only on provider evidence; timeout is Unknown until reconciled.
- First-touch and last-touch attribution are separate; preserve raw UTM values and do not overwrite source history.
- Analytics events never contain raw phone/email, customer name, health/treatment notes or free-text message content.
- Reviews and feedback are distinct; review text is untrusted input.
- Recommendation records preserve evidence, confidence, status, owner decision, experiment and measured outcome.
