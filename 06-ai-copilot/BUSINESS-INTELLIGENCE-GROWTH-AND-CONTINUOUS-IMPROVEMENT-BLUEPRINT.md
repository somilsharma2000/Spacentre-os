# Business Intelligence, Growth Intelligence & Continuous Improvement Blueprint

**Status:** Binding product/engineering specification; design only until code, tests and runtime evidence exist.  
**Scope:** Black Scissor Spa, single business, Phase 1 massage spa only.  
**Authority:** Complements the domain decomposition, workflow registry, AI Copilot specifications, analytics contracts and Admin Control Plane. It does not authorize new business policies or autonomous high-risk actions.

## 1. Product intent

The OS should not merely store records. It should help the owner understand what is happening, why it is happening, what deserves attention next, and whether an approved action improved the business.

Build intelligence as a governed layer over canonical operational records—not as a second database, free-form chatbot, collection of disconnected agents or unverified dashboard.

Three connected layers:
- **Operations:** run today's spa reliably—leads, bookings, rooms, staff, sessions, checkout, inventory and exceptions.
- **Growth:** attract suitable demand and improve conversion, repeat visits, reputation and campaign performance.
- **Intelligence:** explain performance, identify opportunities/risks, recommend experiments and measure outcomes.

Cross-cutting quality plane: data quality, permissions, privacy, audit, reliability, accessibility, security, observability and evaluation apply to all three layers.

## 2. Owner command centre

Create a configurable owner home with:
- Today's schedule: confirmed appointments, pending requests, cancellations, no-shows, walk-ins and capacity by room/staff.
- Action queue: unassigned leads, overdue follow-ups, unresolved complaints, failed payments/reconciliation, low-stock items, pending approvals and integration incidents.
- Business pulse: bookings, completed visits, net collected amount, average bill, new vs returning customers, lead conversion, cancellation/no-show rate, capacity utilization and service mix—only when metric definitions and source data are available.
- Growth pulse: enquiry source, campaign spend (if verified), qualified leads, bookings attributed, repeat visits and review requests/responses.
- Risk pulse: unusual refund/discount activity, unexplained stock variance, missed follow-ups, repeated provider failures and data freshness warnings.
- Daily/weekly briefing generated from the same governed metric layer.

Every metric must show definition, period, timezone, source, last updated, completeness and drill-down records. Missing data displays “Not available” with reason, never zero or fabricated estimates. Owner can hide/reorder cards; permissions still apply.

## 3. Intelligence capabilities by domain

### 3.1 Lead and conversion intelligence
- Deduplicate probable duplicate enquiries with explainable match signals; never auto-merge ambiguous identities.
- Lead response SLA and follow-up queue; detect overdue work.
- Conversion funnel by source, campaign, service interest and time cohort.
- Recommend next follow-up based on explicit enquiry history and contact preferences.
- Identify lost-lead reasons and missing data; never infer sensitive traits.
- Human confirms identity merges and marketing eligibility.

### 3.2 Customer lifecycle and retention
- Lifecycle segments based on transparent operational definitions: new, active, due-for-revisit, lapsed, at-risk only where a validated rule exists, and opted-out.
- Visit frequency, recency, spend and service history only for authorized users and legitimate business purpose.
- Rebooking reminders only with valid channel/purpose consent, frequency caps, quiet hours and current suppression check.
- Suggest service follow-up based on owner-approved non-clinical service metadata; no diagnosis, medical suitability or treatment recommendations.
- Track cohort retention and repeat-visit rates with minimum cohort sizes to reduce re-identification.

### 3.3 Booking and capacity intelligence
- Forecast demand only after sufficient reliable history; show training window, forecast horizon, error and confidence calibration.
- Explain under/over-utilized slots, room bottlenecks, staff skill coverage and lead-time patterns.
- Suggest alternative slots based on deterministic availability only.
- Waitlist priority rules must be transparent, configurable and fair; no hidden sensitive-attribute ranking.
- No-show signal may prioritize human review/reminder, never automatically penalize or deny service.

### 3.4 Service and pricing intelligence
- Service mix, duration variance, add-on attach rate, discount rate and realized average price.
- Contribution/margin analysis only when all required direct-cost and overhead allocation assumptions are present and owner/CA-approved.
- Highlight stale price versions and catalogue inconsistencies between website, booking and POS.
- Suggest a price experiment; never change price, tax or policy automatically.
- Phase 1 catalogue must be massage-only. Do not add facial, salon, hair, nail, makeup, medical or medspa examples/features.

### 3.5 Workforce and room intelligence
- Roster coverage against confirmed demand and required skills.
- Workload balance, utilization and schedule conflicts using objective, disclosed definitions.
- Room turnaround, cleaning checklist completion, maintenance downtime and capacity loss.
- Forecast staffing gaps as a planning aid only.
- No automated performance ranking, discipline, hiring/firing or payroll decision.

### 3.6 Finance and loss prevention
- Daily close variance, payment settlement mismatch, duplicate/unknown payment status, refund exceptions, discount leakage and expense anomalies.
- Cash collected vs invoiced vs gateway settled must remain distinct.
- Explain each exception with source transaction IDs and reconciliation state.
- AI can draft an investigation task; cannot alter ledger, issue refund, write off balance or move money.
- Profit/cash-flow forecast must state included/excluded costs, assumptions, period and data completeness; with missing costs, report unavailable rather than fabricate.

### 3.7 Inventory and procurement intelligence
- Reorder suggestions based on validated usage, lead time, minimum stock and safety stock settings.
- Detect unusual consumption, count variance, expiry/wastage and supplier delay.
- Show calculation and source stock movements.
- Purchase order is a draft until authorized approval; goods receipt is independently verified.
- Never auto-adjust stock to hide a variance.

### 3.8 Marketing and growth intelligence
- Campaign planning from approved services, verified offers and available assets.
- Content calendar, draft generation, brand consistency review, factual claim check and accessibility checks.
- Track channel funnel: reach/impressions where provider reports them, clicks, enquiries, qualified leads, bookings and attributable revenue—clearly distinguish provider-reported from first-party measured data.
- Attribution must preserve first-touch and last-touch separately and report unattributed conversions.
- Recommend experiments with hypothesis, target cohort, budget cap, duration, success metric and stop condition.
- Owner approves public publishing, offers, audience selection and ad spend.
- Do not scrape prohibited platforms, fake reviews, gate reviews or message opted-out contacts.

### 3.9 Customer experience and reputation
- Summarize feedback themes and complaint categories with source links and confidence.
- Detect unresolved complaint SLA and propose a service recovery draft.
- Review requests sent only under neutral policy to eligible customers; no review gating or incentives that violate platform rules.
- Public responses require human approval and must not disclose customer identity or visit details.

### 3.10 Integration and platform intelligence
- Detect stale credentials, repeated webhook failures, sync lag, provider quota exhaustion and drift between provider/internal state.
- Show last known good sync and unresolved reconciliation queue.
- Predictive incident signals are advisory; no autonomous security lockout or credential rotation.
- Keep a manual operating fallback for every critical provider dependency.

## 4. Governed metrics layer

Create a central metric catalogue. Each metric record contains:
- stable metric ID/name and business definition;
- numerator, denominator, exclusions and aggregation grain;
- source tables/events and transformation version;
- timezone, currency and rounding rules;
- freshness SLA and completeness rule;
- allowed roles and minimum cohort threshold;
- owner and effective date;
- test query/fixture and reconciliation tolerance.

Minimum metric definitions to formalize:
- Enquiry count (unique lead definition and dedupe policy).
- Qualified lead count (explicit qualification criteria).
- Lead response time (received to first human/approved response; business-hours treatment).
- Lead-to-booking conversion (cohort and conversion event clearly defined).
- Booking confirmation rate (confirmed / eligible requests).
- Cancellation and no-show rate (separate denominators and exclusions).
- Completed visits (service session completed, not merely booking marked complete).
- Gross sales, discounts, taxes, refunds and net collected (distinct definitions).
- Average bill value (completed invoices; define tax/tip treatment).
- Repeat visit rate and retention cohorts.
- Room/staff utilization (available capacity definition and excluded blocks).
- Inventory variance and wastage.
- Campaign cost, attributed bookings and attributed revenue (source and attribution window).
- Complaint resolution time and customer feedback response rate.

Never add two differently defined values under one “revenue” label. Do not compare partial periods without an explicit comparable-period method.

## 5. Recommendation and experiment lifecycle

Every recommendation is a persisted, reviewable record:
`Detected → EvidenceReady → Drafted → OwnerReview → Approved/Rejected → ExperimentRunning → Measured → Adopted/Stopped`.
Required fields:
- problem/opportunity, evidence links and data window;
- observed fact vs inference vs forecast;
- confidence and known limitations;
- expected benefit range and downside/risk;
- cost/effort estimate and dependencies;
- proposed action, responsible role and approval;
- baseline, target metric, experiment period and stop condition;
- actual outcome and owner decision.

Do not claim causal impact from simple before/after comparison when seasonality, channel mix or other confounders are not controlled. Label observational findings as correlations, not causes.

## 6. AI interaction and orchestration

- One orchestrator; specialist capabilities are bounded skills/workflows, not assumed independent agents.
- Skills may include Owner Briefing, CRM/Retention, Booking/Capacity, Growth/Content, Local SEO Research, Competitor Research, Finance Exceptions, Workforce/Inventory, Reception Drafting and QA/Risk Review.
- Each skill declares input data, allowed read tools, allowed draft tools, forbidden tools, permissions, output schema, evaluation suite, cost budget and fallback.
- Use same application services and authorization as UI; no direct model-to-database access.
- Model receives minimum necessary, permission-filtered, purpose-limited context.
- Retrieval returns source IDs and effective dates. Stale/conflicting evidence triggers clarification/escalation.
- Tool call is re-authorized against current state at execution time. Never trust role, approval or customer ID supplied by model.
- Maintain prompt/model/tool/knowledge version and evaluation trace. Redact PII and secrets.
- If AI provider is unavailable, deterministic workflows continue and the UI clearly shows AI unavailable.

## 7. Intelligence data model (logical; physical design pending)

Add/reconcile:
`MetricDefinition`, `MetricRun`, `MetricSnapshot`, `DataQualityCheck`, `DataFreshnessStatus`, `Insight`, `InsightEvidence`, `Recommendation`, `RecommendationEvidence`, `Experiment`, `ExperimentVariant`, `ExperimentAssignment`, `ExperimentOutcome`, `ForecastRun`, `ForecastPoint`, `ForecastEvaluation`, `Anomaly`, `AnomalyReview`, `CustomerCohort`, `AttributionTouch`, `CampaignConversion`, `AIWorkflowDefinition`, `AIWorkflowVersion`, `AIEvaluationRun`, `AIFeedback`, `OwnerBriefing`.

All snapshots must record metric definition version, query/code version, data cutoff, generation time and completeness. Avoid storing unnecessary copies of raw PII.

## 8. Admin controls

Under Admin:
- Enable/disable each intelligence capability independently.
- Set role access and data scope.
- Configure briefing schedule and recipient.
- Configure forecast minimum data threshold and freshness.
- Configure recommendation thresholds and human approval requirements.
- Set per-feature/day/month AI spend and usage caps.
- Review model/prompt/knowledge versions and evaluation outcomes.
- Approve/reject recommendations and experiments.
- Pause automation/AI globally or per domain.
- Configure retention for insight/evaluation traces.
- View source lineage and metric definitions.
No Admin control may disable mandatory security, consent, audit or financial integrity constraints.

## 9. Evaluation and release gates

Create task-specific golden datasets, reviewed by owner/domain expert:
- metric arithmetic and source lineage;
- missing/partial/stale/conflicting data;
- duplicate customer identity and cross-customer isolation;
- lead prioritization fairness and explanation;
- booking capacity and no-show false positives;
- campaign attribution and consent suppression;
- finance reconciliation and missing-cost handling;
- inventory anomaly false positives;
- prompt injection in customer messages, web pages, reviews and files;
- wrong-role access, tool abuse, approval bypass and repeated side effects;
- multilingual English/Hindi/Hinglish input where supported;
- provider outage, rate limit, timeout and recovery.

Release blockers:
- zero critical unauthorized disclosures or side effects;
- all metric calculations reconcile against source fixtures;
- every recommendation has evidence and limitations;
- no unsupported clinical/sensitive inference;
- consent is rechecked at dispatch;
- no duplicate side effects on retries;
- AI disabled mode leaves all core workflows functional;
- owner can inspect, pause and revoke every capability;
- drift, cost and latency monitoring are active before enabling AI for real operations.

## 10. Build sequence

1. Canonical operational events and data quality/freshness.
2. Metric catalogue and deterministic reports.
3. Owner command centre with source drill-down.
4. Exception queues and rules-based alerts.
5. Lead/booking/capacity insights using transparent rules.
6. Finance/inventory reconciliation insights.
7. Growth attribution and campaign measurement.
8. Recommendation/experiment registry.
9. AI read/draft skills with retrieval and evaluations.
10. Human-approved action drafts.
11. Limited low-risk automation after production evidence.
12. Ongoing outcome measurement, drift review and retirement of ineffective features.

Do not build forecasting or autonomous personalization before sufficient high-quality history exists.

## 11. Completion evidence

For each capability record: requirement IDs, source events/tables, metric definition, UI route, permission, API/tool contract, tests, evaluation dataset/version, sample redacted output, latency/cost, owner review and operational runbook. A chart, AI answer or generated recommendation alone is not evidence of correctness.
