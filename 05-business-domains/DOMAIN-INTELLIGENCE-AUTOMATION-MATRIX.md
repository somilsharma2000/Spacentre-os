# Domain Intelligence & Automation Matrix

**Purpose:** Add intelligence and automation to every suitable business capability without duplicating domain specifications. This is an opportunity map, not implementation evidence.

## Common domain decomposition contract

For each domain document: Mission → Scope/Non-scope → Personas → Subdomains → Capabilities → Workflows/state machines → Data/entities → UI states → API/events → Permissions/approvals → Rules/invariants → Automation → AI/analytics → Integrations → Failure/recovery → Audit/metrics → Tests/acceptance → Runbook.

## Domain opportunity matrix

| Domain | Deterministic automation candidates | Intelligence / AI candidates | Hard guardrails |
|---|---|---|---|
| Business governance | task reminders, policy review cadence, approval routing | decision briefs, risk trend summaries | owner remains decision-maker |
| Brand/content | asset tagging, resize/export pipelines, content calendar reminders | creative QA, consistency checks, draft variants | logo immutable; rights and owner approval |
| Website/CMS | broken-link checks, form routing, metadata checks | conversion insights, content gap suggestions | publish only approved factual content |
| Leads/CRM | dedupe suggestions, assignment, SLA reminders, opted-in follow-ups | lead prioritization, churn/return likelihood with evidence | no sensitive inference; consent, caps, human override |
| Booking | confirmations, reminders, waitlist notification, stale hold expiry | demand forecast, no-show risk signal, slot suggestions | server-side availability, atomic conflict prevention |
| Services/pricing | duration/buffer validation, package expiry reminders | service mix and margin analysis | owner approves price, tax and policy changes |
| Workforce | shift reminders, leave workflow, checklist assignment | capacity/skill coverage, workload imbalance | no automated disciplinary/payroll decision |
| Rooms/equipment | cleaning/turnover checklist, maintenance reminders | utilization and bottleneck analysis | safety checks and human sign-off |
| Customer experience | pre/post visit messages, aftercare delivery | feedback themes, service recovery suggestions | consent, privacy, no diagnosis/treatment advice |
| POS/payments | invoice generation, payment status sync, reconciliation queue | payment exception and leakage detection | never invent payment success; no autonomous refunds |
| Finance/accounting | due reminders, recurring expense capture workflow | cash-flow forecast, variance and margin analysis | ledger immutable/auditable; CA review for tax |
| Inventory/procurement | reorder alerts, expiry alerts, approved stock deductions | usage forecast, variance and wastage detection | stock ledger; purchase approval and receiving checks |
| Marketing/growth | schedule drafts, audience eligibility checks, campaign reporting | channel attribution, campaign insights | consent, budget cap, human approval for publishing/spend |
| Communications/inbox | routing, SLA reminders, approved templates | intent classification, summary, response draft | opt-out, identity verification, no unsolicited send |
| Reputation/reviews | neutral review request after eligible visit, response queue | sentiment/theme trends | no review gating, fake reviews or scraping |
| Analytics/reporting | scheduled report generation, freshness alerts | forecasting, anomaly detection, scenario comparison | metric definitions, source and freshness displayed |
| Integrations | health checks, retry, token expiry alerts, reconciliation | failure pattern and drift detection | signed webhooks, least scopes, secret vault |
| Security/privacy | access review reminders, retention jobs, incident escalation | unusual access pattern triage | human incident owner; no autonomous account lockout without policy |
| Admin/platform | onboarding checklist, configuration validation | adoption and support bottleneck insights | server-side authorization |
| IT/DevOps | CI, dependency alerts, backups, synthetic monitoring | incident correlation and capacity trends | reviewed changes, rollback, no secret exposure |
| AI governance | evaluation scheduling, prompt/version tracking, budget alerts | quality drift and hallucination analysis | AI cannot self-approve or rewrite policy |
| Owner assistant | daily agenda, overdue decision/task digest | evidence-backed prioritized brief | separate private owner scope from staff/customer records |

## Cross-domain event catalogue

Define versioned events and owners; names below are proposals, not implemented contracts:
- LeadCaptured, LeadAssigned, FollowUpDue, ConsentChanged
- BookingRequested, BookingHeld, BookingConfirmed, BookingRescheduled, BookingCancelled, NoShowRecorded
- AppointmentStarted, ServiceCompleted, RoomTurnoverRequired
- InvoiceIssued, PaymentPending, PaymentSettled, RefundRequested, RefundApproved
- StockConsumed, StockAdjusted, ReorderSuggested, PurchaseApproved, GoodsReceived
- ShiftPublished, AttendanceRecorded, LeaveRequested
- FeedbackReceived, ComplaintOpened, ReviewResponseApproved
- CampaignDrafted, CampaignApproved, CampaignPublished
- IntegrationDisconnected, WebhookRejected, SyncConflictDetected
- ApprovalRequested, ApprovalGranted, ApprovalRejected
Every event needs schema version, event ID, aggregate ID/version, occurredAt, tenant/business scope, actor, correlation ID, data classification and idempotency behavior. Do not publish PII in broad events.

## Automation safety checklist

- Is trigger source trusted and authenticated?
- Is the record current and in the correct state?
- Has consent/opt-out/quiet-hour/frequency policy been checked at send time?
- Is the action reversible? If not, require explicit approval.
- Is idempotency guaranteed across retries?
- Can stale jobs be cancelled after booking/customer/policy changes?
- Are rate limits, provider failures and DLQ handled?
- Is there a visible audit trail and manual recovery?
- Is the owner able to pause/kill the automation?
- Is success measured on actual business outcomes, not just messages sent?

## Intelligence quality contract

- Show source records, date range, metric definition and freshness.
- Distinguish observed fact, calculation, prediction and recommendation.
- Display uncertainty/confidence only when calibrated and evaluated.
- Never infer clinical conditions, sensitive traits or protected attributes.
- Never fabricate revenue, profit, review, staff performance or customer intent.
- Do not calculate profit when cost inputs are missing; say data unavailable.
- AI output is advisory unless a separately authorized deterministic action policy allows execution.
- Evaluate false positives, false negatives, fairness, drift, cost, latency and operator override.

## Prioritization score

Score 1–5 for value, frequency, confidence, reversibility and implementation feasibility; score 1–5 for risk and operating cost. High risk or poor data quality blocks automation regardless of total score. Start with low-risk reminders and exception queues; defer autonomous decisions until real-world evidence exists.
