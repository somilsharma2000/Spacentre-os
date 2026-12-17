# Department & Domain Completeness Matrix

**Status:** Coverage audit. Owner discovery remains required.

| Department | Capabilities that must be specified | Key controls |
|---|---|---|
| Owner/governance | approvals, settings, exception dashboard | approval limits, owner-only actions |
| Front desk | walk-ins, enquiries, bookings, check-in/out, queue | identity dedupe, late arrival, handover |
| CRM/sales | lead pipeline, source, SLA, follow-up, lost reasons | assignment, attribution, opt-out |
| Services/catalog | menu, duration, add-ons, price/tax versions | effective dates, staff-specific pricing |
| Rooms/equipment | capacity, maintenance, cleaning buffers | double allocation, turnover buffer |
| Workforce/HR | skills, shifts, leave, attendance, commissions, payroll export | privacy, overtime, payroll reconciliation |
| Service delivery | session checklist, approved notes, consumables | sensitive-note minimization, no diagnosis |
| POS/checkout | cart, split tender, tips, discounts, receipts | idempotency, price override, refund controls |
| Finance/accounting | revenue, expenses, fees, settlements, cash close | immutable ledger, CA/tax review |
| Packages/memberships | prepaid value, sessions, expiry, freeze, renewals | liability balance, partial redemption |
| Gift cards/loyalty | issue, redeem, transfer, points, expiry | fraud and duplicate redemption |
| Inventory | SKU, stock, consumption, reorder, counts | negative stock and variance controls |
| Procurement | suppliers, quotes, PO, receiving, returns | approval thresholds, duplicate invoice |
| Marketing/growth | segments, campaigns, offers, attribution | consent, suppression, frequency caps |
| Website/CMS | pages, forms, booking, policies | accessibility, security, conversion |
| SEO/local | technical SEO, listings, content, schema, reviews | indexing, duplicate pages, listing accuracy |
| Social/content | calendar, assets, approvals, publishing, analytics | rights, partial failure, token expiry |
| Inbox/comms | WhatsApp, email, SMS, calls, templates | consent, delivery, escalation, retention |
| Reputation | review requests, responses, complaints | no review gating or fabrication |
| Automations | triggers, conditions, actions, schedules, logs | idempotency, loops, timezone, kill switch |
| AI Copilot | research, insights, drafts, authorized actions | permissions, approvals, budgets, evidence |
| Integrations | OAuth, scopes, sync, webhooks, health | revocation, secrets, rate limits |
| Security/privacy | access reviews, data requests, retention, incidents | least privilege, breach runbook |
| Reporting | metric definitions, dashboards, exports | freshness, access filters, provenance |
| IT/platform | deploy, backups, monitoring, restore, incidents | RTO/RPO, rollback, recovery evidence |

## Cross-domain journeys
Lead -> booking -> payment -> visit -> inventory consumption -> follow-up -> review -> rebooking must preserve customer identity, consent and attribution. Staff shifts and room capacity feed one availability engine. Finance and stock use auditable movements. AI, marketing and messaging share policy enforcement.

## Domain Definition of Done
Actor/owner; scope; data dictionary; state machine; screens; API contracts; permission matrix; validation; audit events; integrations; automations; failure/recovery; tests; metrics; privacy/retention; runbook; owner acceptance.

## Discovery blockers
Confirm services, durations, prices, staff/skills, rooms/equipment, hours, cleaning buffers, policies, taxes, payment modes, package rules, suppliers, payroll/commission, channels, consent, budget and launch date. Provisional assumptions cannot become production settings without approval.

## Owner-efficiency feature coverage (integrated, not separate products)

| Capability | Primary home in OS | Connected domains | Owner-effort outcome | Guardrail |
|---|---|---|---|---|
| Owner Daily Briefing / Command Center | Command Center | Finance, bookings, CRM, workforce, inventory, approvals | One prioritized daily view instead of checking multiple screens | Show freshness, source and exceptions; no invented metrics |
| Customer retention assistant | Customers / CRM | Bookings, packages, inbox, consent, campaigns | Reduce manual follow-up and missed rebooking | Consent, opt-out, frequency caps, approved templates |
| Smart room/staff allocation | Booking & Operations | Services, skills, shifts, rooms, equipment | Reduce scheduling decisions and booking conflicts | Deterministic availability and transaction constraints |
| Social Media Studio | Growth | Content assets, campaigns, approvals, integrations, analytics | Reduce switching between content tools | Platform permissions, rights checks, approval and per-channel result |
| Inventory/purchase assistant | Inventory & Procurement | Service consumption, suppliers, finance | Reduce stock checking and purchase preparation | Stock ledger, variance checks, purchase approval |
| Profit-leakage detection | Sales & Finance | POS, ledger, refunds, inventory, workforce | Surface missed collections and operational leakage | Explain calculation and evidence; never silently adjust ledger |
| Customer self-service | Website / Customer Portal | Booking, CRM, packages, payments, policies | Reduce reception calls and routine messages | Identity verification, policy checks, payment security |
| Daily operations task orchestration | Operations | Staff, rooms, equipment, checklists, incidents | Reduce verbal chasing and missed opening/closing tasks | Assignment, timestamps, escalation and audit trail |

### Five-value review required for every proposed feature
Record expected time saved, external tool/subscription impact, usability/training impact, measurable business outcome, and feasibility/trust cost. Unknown values stay marked **Not yet measured**; do not invent ROI.

### Cross-domain integration rule
A capability has one canonical home and may surface contextually in other screens. Shared automation infrastructure is embedded behind domain workflows; it is not a separate business product. Do not duplicate customer, booking, payment, content or stock records across feature areas.


## Proactive intelligence, reviews and communications completeness additions

| Capability | Canonical domain | Required behaviour | Guardrails |
|---|---|---|---|
| Owner personal assistant | AI Copilot / Command Center | Daily agenda, reminders, pending decisions, delegated tasks and reports | Owner-configured cadence, quiet hours, permissions and audit |
| Continuous business research | AI Copilot / Research | Source-backed market, competitor, policy and growth insights | Fresh sources, location verification, uncertainty labels; no auto-spend |
| Leak and loophole detection | Finance / Operations / AI | Find missed leads, unfilled capacity, cancellation patterns, stock variance, reconciliation issues and broken workflows | Explain source records; recommendations only until approved |
| Improvement backlog | AI Copilot / Command Center | Rank recommendations by impact, confidence, effort, cost and risk; track outcomes | Baseline first; no invented ROI |
| Review collection and response | CRM / Growth | Neutral post-visit feedback, complaint routing, draft replies and trend analysis | No review gating, fake reviews or positive-only incentives |
| WhatsApp communications | CRM / Inbox / Automation | Approved templates, consent-aware reminders, support and follow-up | Official API/provider, opt-out, quiet hours, rate limits |
| Instagram/social engagement | Growth / Inbox | Calendar, creative drafts, approved publishing, comment/DM triage where API supports it | Official Meta permissions, app review and human approval |
| Omnichannel inbox | CRM / Inbox | Unified enquiries, identity matching, assignment, SLA and handoff | No unsafe identity merge; channel consent and data minimization |
| Business reports and exports | Analytics / AI Copilot | Source-linked reports with definitions, periods and drill-down | RBAC, freshness, privacy masking and verified calculations |


## Lead lifecycle, call handling and website intelligence coverage

| Capability | Canonical domain | Required outcomes | Non-negotiable controls |
|---|---|---|---|
| Inbound/missed calls | Reception / CRM | Call log, lead match, callback queue, SLA and disposition | Provider event verification; no implied marketing consent |
| Lead pipeline | CRM / Sales | New → contacted → qualified → booked/lost with owner and next action | Dedupe, required loss reasons, audit and role scope |
| Follow-up management | CRM / Automation | Due queue, attempts, outcome, reminders and escalation | Consent check at dispatch, quiet hours, caps, cancellation of stale tasks |
| Offers/reconnect | Growth / CRM | Approved offers to eligible customer segments | Owner-approved terms, margin/spend checks, marketing consent |
| Customer lifecycle | CRM / Booking | Lead to visit, payment, feedback, complaint, repeat booking | Canonical identity, source of truth, privacy minimization |
| Telephony integration | Integrations / Reception | Inbound events, missed call, callback, transfer, provider status | Sandbox first, signed webhooks, recording notice and retention review |
| Website analytics | Growth / Analytics | Page engagement, funnel, landing pages, technical health | Consent-aware tags, no PII, server-confirmed conversion events |
| Campaign attribution | Analytics / CRM / Finance | UTM/click ID to qualified lead, booking and actual collections | Distinguish platform modelled metrics from canonical OS facts |
| Improvement intelligence | AI Copilot | Leak detection, recommendations, experiments and outcomes | Evidence, confidence, effort/risk and owner approval |
