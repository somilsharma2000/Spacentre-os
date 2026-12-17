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