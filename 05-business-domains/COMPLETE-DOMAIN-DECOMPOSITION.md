# Complete Business Domain Decomposition — Black Scissor Spa OS

**Authority:** Canonical domain index for the dedicated Black Scissor Spa business OS.  
**Status:** Designed specification baseline; not evidence of implemented software.  
**Owner facts:** Three treatment rooms and five staff are owner-reported planning inputs only; reconfirm before capacity/staffing configuration. Every unknown remains `UNCONFIGURED`.  
**Rule:** This document defines the whole operating business, not only screens or software modules. Detailed specialist documents remain linked from the README and this index.

## 1. Whole-business lifecycle

`Discovery → Lead → Enquiry → Qualification → Consent → Booking → Confirmation → Reminder → Arrival → Check-in → Consultation/Service readiness → Room & staff assignment → Service delivery → Checkout → Payment/reconciliation → Aftercare → Feedback/support → Rebooking/retention`

Parallel lifecycles: staff hire/onboard/train/schedule/perform/leave/offboard; service draft/review/publish/version/retire; room/equipment available/reserved/in-use/cleaning/maintenance; inventory procure/receive/store/consume/waste/count/reorder; finance record/approve/post/reconcile/close/report; campaign plan/approve/schedule/publish/attribute/learn.

## 2. Standard decomposition contract (applies to every domain)

Every module must specify: purpose/outcomes; actors and RBAC; screens and responsive states; commands/queries; workflows and state machines; validation and invariants; entities/ownership/retention; events/outbox/idempotency; integrations; automation/AI permissions; exceptions/recovery/manual fallback; audit/security/privacy; accessibility; metrics/definitions; tests/acceptance; dependencies; configuration owner; status/evidence. A heading or mockup is not implementation.

## 3. Domain catalogue

### D01 — Business governance & configuration
- Modules: business profile; legal/trading identity; locations/contact; hours/holidays; policies; tax/currency/timezone; numbering; feature flags; configuration history; decision register.
- Workflows: draft → owner review → approve → effective-date publish → supersede/rollback. Every change records actor, before/after, reason and effective time.
- Entities: BusinessProfile, BusinessLocation, BusinessHours, Holiday, PolicyVersion, TaxConfiguration, CurrencyConfiguration, BusinessSetting, FeatureFlag, Approval, DecisionRecord.
- Rules: no public publication of unverified address/contact/hours; no destructive edits to historical policy/price snapshots; all critical settings versioned.
- Permissions: owner/Super Admin approves; manager may propose; staff read only approved operational settings.
- Failures/tests: invalid timezone, overlapping hours, expired policy, concurrent edits, rollback, missing approval.

### D02 — Brand, website & digital presence
- Modules: brand assets; website CMS; service pages; FAQs; local SEO; metadata/schema; landing pages; domain/DNS; media library; consented photography; conversion tracking; redirects.
- Workflow: content draft → factual/legal review → owner approval → preview → publish → monitor → revise/archive.
- Entities: BrandAsset, AssetVersion, FontLicence, MediaConsent, WebsitePage, ContentRevision, SEORecord, DomainRecord, Redirect, Publication.
- Rules: approved logo only; no unverified offers, medical claims, prices, hours, address or reviews; track asset provenance/licence; preserve SEO redirects.
- Permissions: marketing drafts; owner approves; only authorized publisher releases.
- Failures/tests: broken domain, expired certificate, missing alt text, unlicensed image, wrong phone/address, rollback and cache invalidation.

### D03 — Customer identity, CRM & consent
- Modules: lead/customer identity; deduplication; profiles; preferences; visit timeline; tags/segments; consent ledger; data access/export/correction/deletion requests.
- Workflow: anonymous enquiry → identity verification/dedup → consent capture → customer profile → interactions → retention/erasure lifecycle.
- Entities: Lead, Customer, ContactPoint, IdentityMatch, ConsentRecord, Preference, SegmentMembership, Visit, CustomerNote, DataSubjectRequest.
- Rules: minimum necessary PII; purpose/channel-specific consent; opt-out suppresses marketing; merge is reversible/audited; treatment notes are restricted and not general CRM notes.
- Permissions: front desk sees operational fields; therapist sees only necessary service context; marketing sees consented audience; owner sees authorized business view.
- Failures/tests: duplicate phone/email, shared family contact, mistaken merge, revoked consent, export/deletion hold and unauthorized object access.

### D04 — Leads, reception, calls & inbox
- Modules: enquiry intake; missed calls; call logs; web/social/WhatsApp inbox adapters; qualification; callback queue; assignment; SLA; spam handling.
- Workflow: received → deduplicated → consent/source classified → assigned → replied/callback → converted/lost/spam → reason captured.
- Entities: Enquiry, Conversation, Message, CallRecord, CallbackTask, ChannelIdentity, Assignment, SLAClock, LeadSource.
- Rules: no fabricated call recording/transcript; recording only with lawful notice/consent; no outbound marketing without consent; provider delivery status must be verified.
- Failures/tests: provider outage, webhook duplicates/out-of-order, missed callback, wrong customer match, agent handoff, retry/DLQ.

### D05 — Service catalogue, pricing & suitability information
- Modules: service categories; service definitions; inclusions/exclusions; duration/buffers; add-ons; price versions; staff skills; room/equipment requirements; customer-facing descriptions; aftercare content.
- Workflow: draft → operational/safety review → owner approve → effective-date publish → supersede.
- Entities: Service, ServiceVersion, PriceVersion, AddOn, ServiceRequirement, SkillRequirement, EquipmentRequirement, AftercareTemplate.
- Rules: no service bookable until required duration/capacity/price/policy fields approved; preserve price at booking; avoid diagnosis/medical suitability claims; qualified human handles contraindications.
- Failures/tests: retired service with future booking, price change, incompatible room/skill, missing duration, tax changes.

### D06 — Booking, availability & appointment orchestration
- Modules: calendar day/week; availability engine; quick booking; online booking; holds; waitlist; recurring booking; reschedule/cancel; walk-in; no-show; deposits; reminders; conflict resolution.
- State: draft → held → pending_confirmation → confirmed → checked_in → in_service → completed; alternate cancelled/expired/no_show/failed.
- Entities: Appointment, AppointmentItem, BookingHold, AvailabilitySlot, WaitlistEntry, BookingPolicySnapshot, BookingChange, Cancellation, NoShow.
- Rules: server-side transaction + database overlap constraints; idempotency; staff skill + shift + room + equipment + buffers; business timezone; policy snapshot; no overbooking unless explicit owner policy.
- Failures/tests: concurrent last-slot requests, hold expiry, staff absence, room closure, duplicate webhooks, timezone boundary, partial reschedule, provider outage and manual booking fallback.

### D07 — Staff, HR & workforce
- Modules: staff profiles; roles; skills/certifications; onboarding; roster; shifts; breaks; leave; attendance; timesheets; payroll/commission inputs; training/SOP acknowledgement; offboarding.
- Workflow: invited → onboarded → active → leave/suspended → offboarded; shift proposed → approved → published → worked/adjusted.
- Entities: StaffMember, StaffRole, Skill, StaffSkill, Credential, Shift, Break, LeaveRequest, AttendanceEvent, Timesheet, CommissionRule, TrainingRecord.
- Rules: no invented skills/credentials; qualification expiry blocks restricted assignment; least privilege; payroll/tax outputs require CA review; staff personal data restricted.
- Failures/tests: overlapping shifts, late/absent staff, expired credential, leave conflict, correction audit, account revocation.

### D08 — Rooms, equipment, facilities & hygiene
- Modules: room register; room features; equipment register; maintenance; cleaning/turnover; hygiene checklists; capacity; downtime.
- Workflow: available → reserved → occupied → service complete → cleaning → inspected → available; maintenance path blocks resource.
- Entities: Room, Equipment, ResourceCapability, ResourceBlock, MaintenanceTicket, CleaningTask, HygieneChecklist, Inspection.
- Rules: resource requirements derive from service; room count currently owner-reported three and requires verification; cleaning buffer mandatory when configured; failed inspection blocks availability.
- Failures/tests: double allocation, broken equipment, late turnover, maintenance overlap, unavailable room fallback.

### D09 — Front desk, check-in & service delivery
- Modules: arrival queue; identity/booking verification; consent confirmation; consultation form; therapist handoff; service progress; add-on approval; service completion; incident/escalation; aftercare handout.
- Workflow: expected → arrived → checked_in → ready → in_service → completed; alternate late/declined/incident/left.
- Entities: CheckIn, ServiceSession, ConsultationRecord, ServiceChecklist, ServiceIncident, Handover, AftercareDelivery.
- Rules: do not record unnecessary sensitive health details; customer consent and staff authority; never promise outcomes; only approved service protocols; incident escalation.
- Failures/tests: walk-in without slot, late arrival, customer declines, staff handoff, incident, service interruption.

### D10 — POS, billing, payments & refunds
- Modules: cart; service/product lines; discounts; tax calculation; deposits; split tender; payment links; invoices/receipts; refunds; cash drawer; day close.
- Workflow: cart → priced snapshot → invoice pending → payment pending → paid/partially_paid/failed → refunded/partially_refunded/voided.
- Entities: Sale, SaleLine, Invoice, Payment, PaymentAttempt, Refund, Discount, TaxLine, CashSession, CashMovement, Receipt.
- Rules: integer minor units/decimal-safe money; immutable posted transactions; idempotency; refund approval matrix; payment provider is source for settlement confirmation; never store card credentials.
- Failures/tests: duplicate callback, timeout with unknown payment result, partial refund, cash variance, invoice numbering race, offline contingency.

### D11 — Finance, ledger, expenses, tax & reconciliation
- Modules: chart of accounts mapping; journal/ledger; expenses; supplier bills; cash close; payment settlement; bank reconciliation; tax reports; profitability only when costs complete; accountant export.
- Workflow: draft → evidence attached → approval → posted → reconciled → closed; correction via reversal/adjustment, not silent edit.
- Entities: Account, JournalEntry, JournalLine, Expense, ExpenseCategory, Settlement, Reconciliation, TaxPeriod, CloseRecord, FinancialAttachment.
- Rules: balanced journal; immutable posted entries; separation of duties; tax logic reviewed by CA; GST applicability/rates remain unconfigured until reviewed; no invented profit.
- Failures/tests: missing evidence, duplicate expense, mismatch settlement, closed-period edit, rounding, reversal audit.

### D12 — Packages, memberships, gift cards & loyalty
- Modules: package catalogue; entitlements; membership billing; gift cards; redemption; expiry; pause/freeze; cancellation; loyalty points; liabilities.
- Workflow: draft → sold → active → partially_redeemed → exhausted/expired/cancelled/refunded.
- Entities: Package, PackageVersion, Entitlement, Membership, GiftCard, Redemption, LoyaltyAccount, LoyaltyTransaction, LiabilityBalance.
- Rules: transparent inclusions, validity and refund/cancellation terms; ledger-backed balances; no double redemption; liability treatment CA-reviewed.
- Failures/tests: concurrent redemption, expired package, partial refund, service discontinued, membership pause/resume.

### D13 — Inventory, procurement & supplier management
- Modules: item master; units; stock ledger; recipes/consumption; wastage; stocktake; reorder thresholds; suppliers; purchase requests/orders; receiving; returns.
- Workflow: request → approval → PO → sent → partially_received/received → invoice_match → closed; stock movement append-only.
- Entities: InventoryItem, UnitOfMeasure, StockLot, StockMovement, ConsumptionRule, WasteRecord, Stocktake, Supplier, PurchaseRequest, PurchaseOrder, GoodsReceipt.
- Rules: no negative stock without explicit policy; unit conversion explicit; batch/expiry where relevant; purchase requires approval and budget; inventory is not edited directly.
- Failures/tests: duplicate receipt, damaged goods, unit mismatch, expired lot, stock variance, supplier outage.

### D14 — Marketing, Growth Studio & attribution
- Modules: audience; campaign calendar; content briefs; creative assets; offer governance; approval; scheduling; publishing adapters; UTM/source attribution; campaign performance.
- Workflow: idea → brief → draft → factual/brand review → owner approval → scheduled → published → measured → archived.
- Entities: Campaign, Audience, CreativeBrief, CreativeAsset, Offer, Approval, PublicationAttempt, AttributionTouch, CampaignMetric.
- Rules: consent and platform policy; no fake reviews/claims/discount urgency; public content requires approval; attributed metrics state methodology and uncertainty.
- Failures/tests: wrong offer dates, platform API failure, duplicate publish, revoked consent, attribution loss, rollback/correction.

### D15 — Customer Success, feedback, complaints & reputation
- Modules: feedback capture; surveys; review requests; complaint triage; service recovery; escalation; response SLA; root-cause analysis; customer-safe portal.
- Workflow: received → triaged → assigned → investigating → response_draft → approved → resolved → follow-up/closed; reopen supported.
- Entities: Feedback, Complaint, Case, CaseEvent, Resolution, ReviewRequest, PublicReviewReference, SatisfactionResponse.
- Rules: no invented reviews or scores; do not suppress negative feedback; refund/compensation approval; private staff notes never shown to customer.
- Failures/tests: abusive message, urgent safety concern, unresolved case, duplicate case, public response approval.

### D16 — Communications & automation engine
- Modules: templates; channel preferences; scheduler; transactional outbox; queue; retries; DLQ; quiet hours; opt-out; suppression; automation builder; kill switch.
- Workflow: event → eligibility/consent → template render → approval if needed → queued → dispatched → provider-confirmed/failed/unknown → retry/DLQ.
- Entities: Automation, Trigger, Rule, Action, MessageTemplate, OutboxEvent, DeliveryAttempt, Suppression, RetryPolicy, DeadLetter.
- Rules: idempotent; rate-limited; no send if consent absent; delivery status distinguishes accepted/delivered/read; no hidden autonomous marketing.
- Failures/tests: duplicate event, out-of-order callback, invalid template, rate limit, provider outage, kill switch.

### D17 — Analytics, reporting & business intelligence
- Modules: metric dictionary; dashboards; cohort/retention; service/staff/room utilization; source attribution; finance reports; exports; freshness/lineage.
- Workflow: event/source → validated transformation → metric calculation → freshness check → role-filtered report → export audit.
- Entities: MetricDefinition, DataSource, DataQualityCheck, AggregateSnapshot, Report, ExportJob, MetricLineage.
- Rules: every metric has definition, unit, period, source, timezone and freshness; booking/payment source of truth stays transactional systems; no fake sample KPI.
- Failures/tests: stale pipeline, late events, double count, timezone, incomplete costs, permission leakage.

### D18 — AI Copilot & private Owner Personal Assistant
- Modules: business Copilot; owner-only assistant; knowledge registry; retrieval; typed tools; action drafts; approvals; evals; cost/latency budgets; kill switch.
- Workflow: question → identity/permission → source retrieval → grounded answer with citations/freshness → optional draft → explicit approval → typed action → audit.
- Entities: KnowledgeSource, KnowledgeVersion, RetrievalTrace, AIConversation, ToolDefinition, ToolCall, ApprovalRequest, EvaluationCase, ModelUsage.
- Rules: business Copilot sees only authorized business data; owner Personal Assistant is separate private scope and cannot expose personal tasks/memory to staff/customers; AI cannot independently refund, spend, publish, alter prices/permissions or delete.
- Failures/tests: prompt injection, stale source, hallucination, provider outage, tool schema mismatch, approval bypass, data exfiltration, token-cost runaway.

### D19 — Integrations & partner services
- Modules: provider registry; adapters; OAuth/scopes; webhook verification; sync cursors; health; rate limits; credential rotation; disconnect/revoke.
- Workflow: proposed → owner approved → credentials connected → scope verified → health check → active → degraded/disconnected/revoked.
- Entities: Integration, ProviderAccount, CredentialReference, ScopeGrant, WebhookEvent, SyncRun, ProviderHealth, DisconnectEvent.
- Rules: never store secrets in Git; no Connected badge before live verified health; least scopes; adapters replaceable; owner approval for paid provider.
- Failures/tests: expired token, webhook spoof, replay, provider outage, rate limit, partial sync, disconnect and data reconciliation.

### D20 — Security, privacy, legal & compliance governance
- Modules: identity/session/MFA; RBAC/ABAC; audit; data classification; consent; retention; DSAR; encryption; threat model; incident response; legal register.
- Workflow: access request → approval → grant → periodic review → revoke; incident detect → contain → investigate → notify as legally advised → remediate.
- Entities: User, Role, Permission, RoleBinding, Session, AuditEvent, DataClassification, RetentionPolicy, ConsentRecord, Incident, AccessReview.
- Rules: server-side object authorization; no shared superuser; minimum data; documented retention; legal/CA review for tax/privacy obligations; no compliance certification claims without assessment.
- Failures/tests: BOLA/IDOR, session theft, privilege escalation, export abuse, secret leak, restore and incident drill.

### D21 — Cloud, DevOps, reliability & disaster recovery
- Modules: local/preview/staging/prod environments; CI/CD; secrets; migrations; feature flags; observability; backups; restore; rollback; incident/on-call; cost guardrails.
- Workflow: PR → checks → review → preview → staging approval → release approval → deploy → smoke → monitor → rollback if required.
- Entities: Environment, Deployment, Release, Migration, SecretReference, BackupRun, RestoreDrill, Incident, SLO, CostBudget.
- Rules: no production deploy without owner gate; migrations reversible/expand-contract; backups encrypted and tested; secrets never committed; costs alert before budget breach.
- Failures/tests: failed deployment, migration failure, region outage, backup corruption, queue backlog, unexpected spend.

### D22 — QA, monitoring, training & continuous improvement
- Modules: requirement traceability; unit/integration/E2E; contract/concurrency/security/accessibility/performance tests; visual regression; UAT; SOP/training; telemetry; feedback-to-roadmap.
- Workflow: requirement → acceptance criteria → implementation → independent review → test evidence → release gate → monitored outcome → improvement.
- Entities: Requirement, TestCase, TestRun, Defect, Review, TrainingModule, SOPAcknowledgement, ImprovementProposal, ReleaseGate.
- Rules: test author not sole approver for high-risk areas; status evidence required; no skipped test reported as pass; critical failures block release.
- Failures/tests: flaky tests, false green, missing coverage, visual regressions, untrained staff, monitoring blind spot.

## 4. Cross-domain invariants (non-negotiable)
1. One authoritative customer identity graph; merges are auditable and recoverable.
2. Booking availability is computed across service duration/buffers, staff skill/shift, room, equipment and policy snapshots; database protects against races.
3. Appointment, price, tax and policy snapshots preserve what was agreed at booking/sale time.
4. Money is decimal-safe/minor-unit; posted ledger records are immutable and corrections are reversals.
5. Stock is a movement ledger; no silent on-hand edits.
6. Consent is purpose/channel-specific, timestamped, revocable and checked at send time.
7. All external events are authenticated, idempotent, replay-safe and observable.
8. All privileged actions are server-authorized and audited.
9. Customer-visible fields are explicitly allow-listed; internal notes are private.
10. AI is non-authoritative, permission-filtered and unable to bypass application services/approvals.
11. Owner Personal Assistant data is isolated from Spa OS business scopes.
12. No operational KPI is shown as real without source, period, definition and freshness.
13. Business configuration unknowns remain `UNCONFIGURED`, never guessed.
14. A human/manual fallback exists for booking, checkout, customer support and essential operations during outages.

## 5. Shared entity families (target inventory, not implemented schema)
Identity/access; business configuration; catalogue/pricing; customer/consent; enquiry/conversation; appointment/resource; staff/workforce; service delivery; POS/payment/ledger; package/loyalty; inventory/procurement; campaign/content/attribution; feedback/case; messaging/outbox; analytics/lineage; AI/knowledge/approval; integrations/webhooks; security/audit/retention; deployment/incident/test.

Each entity must have owner domain, primary key strategy, tenant/business scope (single-business boundary), PII class, retention, audit needs, indexes, foreign-key policy and lifecycle. Do not create tables until architecture and migration review.

## 6. Role and permission baseline
- Owner/Super Admin: all business configuration and approval authority; owner-private assistant scope remains separately protected.
- Manager: operational oversight, schedules, case assignment; financial/configuration powers only when explicitly granted.
- Front Desk: customer lookup, enquiry, booking, check-in, checkout within limits; no unrestricted finance exports or staff HR data.
- Therapist/Service Staff: own schedule, assigned service context, room readiness and minimal customer information; no billing administration or marketing exports.
- Finance: invoices, payment records, reconciliation and approved reports; no arbitrary role administration.
- Marketing: approved assets/content, consent-filtered audiences and campaign analytics; no treatment notes or payment data.
- System/Integration service identities: narrowly scoped non-human permissions, secrets managed outside Git.
Every API must enforce object-level authorization; hiding UI controls is not security.

## 7. Business discovery register — must remain explicit
UNCONFIGURED until owner evidence/approval: legal entity; official address map pin/postcode/contact ownership/hours; service list/prices/durations/buffers/inclusions; staff identities/roles/skills/credentials/shifts; room/equipment mapping; booking/deposit/cancellation/no-show/refund rules; tax/GST treatment; payment provider; cash handling; supplier catalogue/stock units/costs; package/membership terms; consent wording/channels; website domain/social handles; retention policy; budget/volume/launch date; customer languages; support SLA.

## 8. Acceptance gates for domain completeness
A domain is Designed only when its decomposition contract is filled and reviewed. Implemented only when real workflows, server-side rules, data migrations and role controls exist. Tested only with recorded tests for happy path, edge cases, concurrency where applicable, permissions, provider failures and recovery. Verified only after representative owner/staff UAT in named environment. Released only after owner approval and release gates. Monitored only when production telemetry, alert ownership and incident response are active.

## 9. Independent Devil's Advocate review
A reviewer independent of the feature author challenges: (a) does the feature solve a validated spa job? (b) is it simpler than current workflow? (c) what is the authoritative data source? (d) can two users race? (e) what if provider/network/model is down? (f) can roles see another person's/customer's data? (g) can money/stock/booking be corrupted? (h) are consent and legal assumptions valid? (i) can owner operate without AI? (j) can it be restored/rolled back? (k) are costs and lock-in justified? (l) what evidence proves acceptance? Reviewer records objections, severity, disposition and unresolved residual risk. It cannot approve its own implementation; high-risk sign-off requires qualified human review.

## 10. Build sequence
Governance/discovery → identity/RBAC/audit → data/migrations/events → design system/app shell → catalogue/resources/workforce → booking/CRM → check-in/service delivery → POS/payment/ledger → inventory/procurement → communications → customer success → website/growth → analytics → AI read-only → approved AI drafts/actions → integration hardening → UAT/DR/security review → controlled release.
