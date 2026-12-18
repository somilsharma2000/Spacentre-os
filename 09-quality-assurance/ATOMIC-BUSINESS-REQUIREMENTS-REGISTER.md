# Atomic Business Requirements Register — Black Scissor Spa OS

**Status:** First controlled atomic requirement baseline derived from the existing canonical domain decomposition and linked specialist specifications. It is not yet exhaustive of every paragraph in every document. Muse must import remaining source requirements without deleting or paraphrasing away constraints.
**ID policy:** IDs BS-D01-001…BS-D22-004 are now allocated below. Do not reuse or renumber them. Cross-domain invariants use BS-X-### in the cross-domain section.

## Requirements

### D01 — Governance & configuration
- **BS-D01-001** The system shall maintain one owner-approved business profile with versioned identity, address, contact, timezone, hours and holiday configuration. *Accept:* changes are draft until approved; public routes never publish unverified fields. Test: GOV-CONFIG-APPROVAL.
- **BS-D01-002** The system shall version business policies, price/tax settings and effective dates without rewriting historical booking or invoice snapshots. *Accept:* historical records retain the policy version applied at transaction time. Test: GOV-POLICY-SNAPSHOT.
- **BS-D01-003** The system shall require server-side permission, reason and audit evidence for privileged configuration changes. *Accept:* direct API/Server Action calls without permission are denied. Test: GOV-PRIVILEGE-DENY.
- **BS-D01-004** The owner shall be able to review pending decisions, approvals and exceptions from one command view. *Accept:* each item links to source record, owner and state. Test: GOV-APPROVAL-INBOX.

### D02 — Brand, website & digital presence
- **BS-D02-001** The public root route shall present a premium Black Scissor Spa experience using the exact approved B3 artwork and approved brand system. *Accept:* no substitute logo, fabricated offer or sample contact detail. Test: WEB-BRAND-LOCK.
- **BS-D02-002** Public service, location, hours, contact, review and treatment claims shall be displayed only from verified owner-approved sources. *Accept:* unverified fields remain hidden or explicitly unavailable. Test: WEB-FACT-GATE.
- **BS-D02-003** Public pages shall provide accessible, responsive service discovery and enquiry/booking entry points. *Accept:* tested mobile/desktop layouts, labels, keyboard flow and form validation. Test: WEB-RESPONSIVE-ACCESS.
- **BS-D02-004** Website pages shall expose canonical metadata, sitemap, robots, structured data and redirects based only on verified business facts. *Accept:* crawler report has no broken canonical or invented local data. Test: WEB-SEO-CRAWL.

### D03 — Customer identity, CRM & consent
- **BS-D03-001** The system shall maintain a canonical customer identity and deduplicated contact points without automatic merge based only on name similarity. *Accept:* ambiguous matches enter human review. Test: CRM-IDENTITY-MERGE.
- **BS-D03-002** The system shall record consent by contact point, channel and purpose with evidence, notice version, timestamp and withdrawal. *Accept:* opt-out takes effect for the relevant purpose/channel. Test: CRM-CONSENT-LEDGER.
- **BS-D03-003** Customer records shall expose only role-authorized fields and minimum necessary data. *Accept:* object-level authorization prevents cross-customer access. Test: CRM-IDOR.
- **BS-D03-004** The system shall process verified access, correction, export and erasure requests with retention/legal-hold controls and audit. *Accept:* request state and processor propagation are traceable. Test: CRM-PRIVACY-REQUEST.

### D04 — Leads, reception, calls & inbox
- **BS-D04-001** Every inbound enquiry from enabled channels shall be persisted with source, timestamp, identity confidence, consent context and processing status. *Accept:* duplicate webhook does not create duplicate lead. Test: LEAD-INGEST-IDEMPOTENT.
- **BS-D04-002** Every genuine lead shall have an owner/queue, state, next action or documented closure reason. *Accept:* overdue unassigned leads are visible and escalated. Test: LEAD-OWNERSHIP-SLA.
- **BS-D04-003** Missed calls shall create a callback task when provider evidence confirms the call outcome; they shall not trigger unsolicited promotional messages. *Accept:* callback task exists; marketing dispatch is suppressed without consent. Test: LEAD-MISSED-CALL.
- **BS-D04-004** Call recording/transcription shall remain disabled until lawful notice, consent, access and retention controls are approved. *Accept:* default configuration stores no recording/transcript. Test: LEAD-RECORDING-DENY.

### D05 — Service catalogue & pricing
- **BS-D05-001** Every bookable service shall have an owner-approved version defining category, description, duration, buffers, inclusions/exclusions and resource/skill requirements. *Accept:* incomplete draft service cannot be booked. Test: CAT-SERVICE-ACTIVATION.
- **BS-D05-002** Service prices and tax treatment shall be effective-dated and snapshotted on booking/invoice. *Accept:* future price change does not alter historical sale. Test: CAT-PRICE-SNAPSHOT.
- **BS-D05-003** Customer-facing service copy shall not make medical, diagnosis, guaranteed-result or unapproved suitability claims. *Accept:* safety/contraindication query escalates to qualified human. Test: CAT-CLAIM-REVIEW.
- **BS-D05-004** The system shall validate required staff skills, room and equipment compatibility before a service is allocated. *Accept:* incompatible resource is rejected server-side. Test: CAT-RESOURCE-COMPATIBILITY.

### D06 — Booking & availability
- **BS-D06-001** Availability shall be calculated using service duration/buffers, staff skills/shifts/leave, rooms, equipment, business hours and existing allocations. *Accept:* each constraint is represented in tests. Test: BOOK-AVAILABILITY-RULES.
- **BS-D06-002** Booking hold/confirmation/reschedule shall be atomic and protected by database-level overlap constraints and idempotency. *Accept:* concurrent conflicting attempts yield exactly one allocation. Test: BOOK-RACE.
- **BS-D06-003** Booking and payment shall have separate state machines and customer-facing status. *Accept:* payment success alone cannot mark booking confirmed. Test: BOOK-PAYMENT-SEPARATION.
- **BS-D06-004** Reschedule/cancel/no-show shall apply the policy snapshot and record actor, reason and audit history. *Accept:* conflicting reschedule rolls back without losing original slot. Test: BOOK-RESCHEDULE-ATOMIC.

### D07 — Staff & workforce
- **BS-D07-001** Staff profiles shall separate operational role/skills from private HR information. *Accept:* each role sees only permitted fields. Test: STAFF-PII-RBAC.
- **BS-D07-002** Scheduling shall prevent assignment outside active shifts, approved leave and verified required skills. *Accept:* unavailable staff cannot be allocated. Test: STAFF-SHIFT-SKILL.
- **BS-D07-003** Attendance, timesheet and commission corrections shall be traceable and approved under owner policy. *Accept:* changes retain old/new values and reason. Test: STAFF-ATTENDANCE-AUDIT.
- **BS-D07-004** Payroll/commission outputs shall be exports or calculated drafts until owner and CA-approved rules exist. *Accept:* no statutory payroll filing or automatic wage payment. Test: STAFF-PAYROLL-GATE.

### D08 — Rooms, equipment & facilities
- **BS-D08-001** Each room/equipment resource shall have capability, status, maintenance and availability records. *Accept:* resource count and features remain unconfigured until owner confirms. Test: ROOM-REGISTRY.
- **BS-D08-002** Cleaning/turnover and maintenance blocks shall prevent new allocation until the resource is released by an authorized check. *Accept:* incomplete checklist blocks availability. Test: ROOM-TURNOVER-BLOCK.
- **BS-D08-003** Resource allocation shall be conflict-free under concurrent booking and maintenance changes. *Accept:* no double allocation. Test: ROOM-RACE.
- **BS-D08-004** The manager shall be able to see resource readiness and downtime exceptions. *Accept:* each block has reason, owner and expected resolution. Test: ROOM-EXCEPTION-VIEW.

### D09 — Front desk & service delivery
- **BS-D09-001** Front desk shall verify customer and booking before check-in and show accurate appointment status. *Accept:* wrong customer/booking association is rejected. Test: DESK-CHECKIN-IDENTITY.
- **BS-D09-002** Service session transitions shall be recorded with actor, time and required readiness checklist. *Accept:* service cannot start if required room/staff readiness is false. Test: SESSION-READY-GATE.
- **BS-D09-003** Service notes shall be minimized, classified and role-restricted; the OS shall not diagnose or infer medical conditions. *Accept:* sensitive note fields are not exposed to marketing/AI by default. Test: SESSION-NOTE-RBAC.
- **BS-D09-004** Service completion and room turnover shall be separate verified events. *Accept:* completed session does not automatically mark room ready. Test: SESSION-TURNOVER.

### D10 — POS, billing, payments & refunds
- **BS-D10-001** Checkout shall calculate line items, approved discounts, tax, deposits, tips and split tender using exact money representation. *Accept:* totals reconcile without floating-point drift. Test: POS-DECIMAL-EXACT.
- **BS-D10-002** Payment capture shall be idempotent and provider-confirmed; ambiguous timeout shall enter reconciliation-required state. *Accept:* retry cannot double-charge. Test: PAY-UNKNOWN / PAY-REPLAY.
- **BS-D10-003** Refund/void shall be role-gated, reasoned and linked to original transaction. *Accept:* cumulative refund cannot exceed refundable captured amount. Test: PAY-REFUND-LIMIT.
- **BS-D10-004** The system shall never store raw card PAN/CVV and shall use provider-hosted/tokenized payment capture. *Accept:* security scan finds no raw card storage. Test: PAY-PCI-DATA-MINIMIZATION.

### D11 — Finance, ledger, tax & reconciliation
- **BS-D11-001** Posted financial entries shall be immutable; corrections use linked reversal/adjustment entries. *Accept:* posted record cannot be silently edited/deleted. Test: FIN-APPEND-ONLY.
- **BS-D11-002** Payment settlement, provider fees, cash movements and invoices shall be reconcilable with visible unresolved variance. *Accept:* unexplained variance blocks close. Test: FIN-SETTLEMENT-RECON.
- **BS-D11-003** Tax rules and invoice treatment shall remain unconfigured until qualified CA review and owner approval. *Accept:* no assumed GST rate/classification. Test: FIN-TAX-ACTIVATION.
- **BS-D11-004** Profit shall be withheld or labelled incomplete when cost data is missing. *Accept:* dashboard never invents margin/profit. Test: FIN-PROFIT-COMPLETENESS.

### D12 — Packages, memberships, gift cards & loyalty
- **BS-D12-001** Package/membership/gift-card products shall have approved terms, price, expiry, pause/cancel/refund and redemption rules before sale. *Accept:* draft cannot be sold. Test: ENTITLEMENT-PUBLISH-GATE.
- **BS-D12-002** Entitlement balances and redemptions shall be ledger-backed and atomic. *Accept:* concurrent redemption cannot overdraw balance. Test: ENTITLEMENT-REDEMPTION-RACE.
- **BS-D12-003** Customer shall see only their own balance, terms and redemption history. *Accept:* object-level access enforced. Test: ENTITLEMENT-IDOR.
- **BS-D12-004** Financial liability/accounting treatment shall be reviewed by CA before live packages or stored value is activated. *Accept:* unapproved product remains draft. Test: ENTITLEMENT-CA-GATE.

### D13 — Inventory & procurement
- **BS-D13-001** Stock changes shall be represented by append-only movements with item, unit, quantity, actor, source and reason. *Accept:* balance cannot be overwritten directly. Test: STOCK-MOVEMENT-LEDGER.
- **BS-D13-002** Concurrent consumption/count/receiving shall preserve stock integrity and configured negative-stock policy. *Accept:* no silent negative or duplicate movement. Test: STOCK-RACE.
- **BS-D13-003** Purchase order, goods receipt, supplier invoice and return shall be distinct records. *Accept:* partial receipt and variance remain visible. Test: STOCK-GOODS-RECEIPT.
- **BS-D13-004** Reorder suggestions shall not place purchases; purchase requires authorized approval and budget check. *Accept:* AI cannot autonomously buy stock. Test: STOCK-PURCHASE-APPROVAL.

### D14 — Marketing & Growth Studio
- **BS-D14-001** Campaign audiences shall be calculated from permitted data and revalidated against consent/suppression at dispatch. *Accept:* opt-out race blocks send. Test: MKT-CONSENT-RACE.
- **BS-D14-002** Content shall progress through draft, factual/brand review, owner approval and per-channel publish states. *Accept:* draft is never shown as published. Test: MKT-PUBLISH-APPROVAL.
- **BS-D14-003** Attribution shall preserve source evidence and distinguish first/last touch. *Accept:* missing source remains unknown, not guessed. Test: MKT-ATTRIBUTION-LINEAGE.
- **BS-D14-004** Offers, discounts and campaign spend shall use owner-approved policy and budget. *Accept:* no fabricated urgency/discount or autonomous spend. Test: MKT-OFFER-BUDGET-GATE.

### D15 — Customer Success & reputation
- **BS-D15-001** Feedback and complaint cases shall have severity, owner, state, SLA and resolution evidence. *Accept:* overdue cases escalate. Test: CX-CASE-SLA.
- **BS-D15-002** Review requests shall be neutral and consistent for eligible customers; negative feedback shall not be suppressed. *Accept:* no gating or fake reviews. Test: CX-REVIEW-COMPLIANCE.
- **BS-D15-003** Sensitive safety/payment/harassment complaints shall be escalated to a human manager. *Accept:* AI cannot diagnose, admit liability or promise compensation. Test: CX-SENSITIVE-ESCALATION.
- **BS-D15-004** Customer-facing responses shall be traceable to approved templates/policies and communication consent. *Accept:* message eligibility checked before send. Test: CX-RESPONSE-POLICY.

### D16 — Communications & automation
- **BS-D16-001** Critical outbound messages shall use durable outbox/queue processing with idempotency, bounded retry and dead-letter recovery. *Accept:* worker restart loses no critical job and duplicate has one effect. Test: MSG-QUEUE-RECOVERY.
- **BS-D16-002** Every dispatch shall re-check current consent, purpose, quiet hours, frequency caps and suppression. *Accept:* no send after effective opt-out. Test: CONSENT-RACE.
- **BS-D16-003** Provider accepted/sent/delivered/read/failed/unknown states shall remain distinct. *Accept:* timeout is unknown until reconciled. Test: MSG-DELIVERY-STATE.
- **BS-D16-004** Owner/manager shall have a global pause/kill switch and auditable automation run history. *Accept:* pause blocks future queued work safely. Test: AUTO-KILL-SWITCH.

### D17 — Analytics & reporting
- **BS-D17-001** Every KPI shall define formula, source, period, timezone, freshness and completeness. *Accept:* metric opens its source lineage. Test: BI-METRIC-LINEAGE.
- **BS-D17-002** Reports shall be role-filtered and exports permissioned/audited. *Accept:* direct export endpoint denies unauthorized roles. Test: BI-EXPORT-RBAC.
- **BS-D17-003** Incomplete or stale inputs shall be visibly labelled; missing values shall not be presented as zero. *Accept:* partial source outage shows incomplete state. Test: BI-STALE-INCOMPLETE.
- **BS-D17-004** Forecasts/recommendations shall distinguish observed facts from estimates and disclose method/confidence. *Accept:* owner can inspect inputs and limitations. Test: BI-FORECAST-EVIDENCE.

### D18 — AI Copilot & Owner Personal Assistant
- **BS-D18-001** Business Copilot shall retrieve only records authorized for the initiating user and show source/freshness. *Accept:* cross-role data access denied. Test: AI-RBAC-GROUNDING.
- **BS-D18-002** Owner Personal Assistant shall have separate owner-only scope and must not be exposed to staff, customer or business Copilot. *Accept:* access denied for every non-owner role. Test: AI-OWNER-SCOPE.
- **BS-D18-003** AI tool calls shall use typed allowlisted domain commands and server-side policy checks; arbitrary SQL/shell is prohibited. *Accept:* prompt injection cannot invoke an unapproved tool. Test: AI-TOOL-DENY.
- **BS-D18-004** Sensitive AI actions shall require exact-parameter preview, fresh human approval, idempotency and post-action read-back. *Accept:* edited action invalidates approval; unknown outcome is not success. Test: AI-ACTION-APPROVAL.

### D19 — Integrations & partners
- **BS-D19-001** Every provider connection shall record owner approval, scopes, credential reference, health and revocation path. *Accept:* no Connected badge without live auth/scope/health verification. Test: INT-CONNECTION-HEALTH.
- **BS-D19-002** Webhooks shall verify signature, replay window, provider event ID and schema before processing. *Accept:* spoof/replay is rejected. Test: INT-WEBHOOK-VERIFY.
- **BS-D19-003** External sync shall declare field ownership, versioning, conflict queue and reconciliation. *Accept:* no silent last-write-wins on booking/payment/consent. Test: INT-SYNC-CONFLICT.
- **BS-D19-004** Provider outage/expiry/rate-limit shall degrade safely and allow disconnect/revoke. *Accept:* internal source-of-truth data remains intact. Test: INT-OUTAGE-REVOKE.

### D20 — Security, privacy & compliance
- **BS-D20-001** Authentication/session management shall use a maintained auth library, secure cookies, MFA for owner/admin and revocation. *Accept:* session expiry/recovery and MFA tests pass. Test: SEC-SESSION-MFA.
- **BS-D20-002** All protected data/actions shall enforce server-side RBAC and object-level authorization in a centralized DAL. *Accept:* direct endpoint and IDOR tests deny. Test: SEC-DAL-IDOR.
- **BS-D20-003** Sensitive/privileged actions shall emit audit events with actor, target, reason, time and outcome. *Accept:* audit reconciliation covers every required action. Test: SEC-AUDIT-COVERAGE.
- **BS-D20-004** Data collection, retention, export, deletion and incident handling shall be documented and reviewed for applicable law. *Accept:* CA/legal/privacy review is recorded before launch. Test: SEC-PRIVACY-GATE.

### D21 — Platform, DevOps & recovery
- **BS-D21-001** Every environment shall separate secrets/configuration and use least-privilege credentials. *Accept:* secret scan and environment validation pass. Test: OPS-SECRET-SCAN.
- **BS-D21-002** Database migrations shall be reviewed, versioned, tested and have rollback/forward-recovery plans. *Accept:* migration tested on disposable PostgreSQL. Test: OPS-MIGRATION-ROLLBACK.
- **BS-D21-003** Backups shall be encrypted, monitored and proven by isolated restore drills against owner-approved RPO/RTO. *Accept:* restore integrity report exists. Test: OPS-RESTORE-DRILL.
- **BS-D21-004** Logs/traces/alerts shall be structured, redacted and actionable. *Accept:* no secret/PII leakage; critical incident alert delivered. Test: OPS-OBSERVABILITY-REDACTION.

### D22 — QA, monitoring, training & improvement
- **BS-D22-001** Each feature shall map requirement→screen→API→entity→permission→workflow→failure→test→owner acceptance. *Accept:* no critical orphan requirement. Test: QA-TRACEABILITY-COVERAGE.
- **BS-D22-002** Critical journeys shall have unit, PostgreSQL integration, concurrency, E2E and recovery tests. *Accept:* evidence includes commit, environment, dataset and run output. Test: QA-CRITICAL-SUITE.
- **BS-D22-003** Public/admin surfaces shall be evaluated against WCAG 2.2 AA using automated and manual testing. *Accept:* keyboard, screen-reader and responsive findings are resolved or explicitly accepted. Test: QA-ACCESSIBILITY.
- **BS-D22-004** Release requires independent security, operational and owner acceptance with rollback/runbook evidence. *Accept:* no S0/S1 issue open; release status is evidence-backed. Test: QA-RELEASE-GATE.

## Cross-domain requirements
- **BS-X-001** Booking, payment, consent and inventory state changes shall be idempotent and recoverable.
- **BS-X-002** No core booking, front desk or checkout workflow shall depend on AI/provider availability.
- **BS-X-003** Public repository content shall contain no credentials, customer/staff PII, production exports or private logs.
- **BS-X-004** Public marketing claims, service details, reviews, prices and location facts shall be owner-verified before publication.
- **BS-X-005** All externally triggered side effects shall be auditable, bounded and manually recoverable.
- **BS-X-006** One canonical source of truth shall exist for each customer, booking, payment, ledger and stock movement.

## Source mapping and next reconciliation
Each domain group is derived from its corresponding D01–D22 section in `05-business-domains/COMPLETE-DOMAIN-DECOMPOSITION.md`, with supporting details from the relevant specialist specifications. The IDs are now allocated for this first atomic baseline. MQ-01 must import any additional atomic MUST/SHALL clauses from all source documents, preserving original path/heading/wording and adding mappings rather than replacing this register.

## Status rule
All requirements above are **Designed**, not Implemented or Tested. Update individual status only with code, test and reviewer evidence. No aggregate completion percentage may be calculated from documentation presence alone.
