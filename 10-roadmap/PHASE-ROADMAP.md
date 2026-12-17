# Phase Roadmap

Phases are gated; dates and effort are not estimated until business discovery, technical audit and budget are complete.

| Phase | Deliverable | Exit criteria |
|---|---|---|
| 0. Repository & project foundation | Governance, product blueprint, research register, role charters, decision/risk logs | Source of truth reviewed; owner confirms scope |
| 1. Business discovery | Verified services, policies, staff, rooms, hours, taxes, providers | Owner-approved configuration workbook |
| 2. Product specification | Screen map, journeys, department/domain matrix, SEO, automation/reminder policies, permissions, acceptance criteria | Traceability complete for MVP; owner approves workflows and policies |
| 3. Architecture contracts | Logical/physical ERD, data dictionary, API/OpenAPI contracts, event/outbox catalogue, state machines, backend module boundaries, queue design, authorization matrix, threat model, deployment topology | Independent backend/security review; transaction and failure contracts signed off |
| 4. Platform foundation | Auth, RBAC, audit, design system, CI/CD, environments | Security and foundation tests pass |
| 5. Core operations | Catalog, customer, staff/resources, booking, front desk | Concurrency and E2E booking tests pass |
| 6. Commercial core | POS, payments, refunds, ledger, packages, inventory | Reconciliation and finance tests pass |
| 7. Digital presence & growth | Website/CMS, technical/local SEO, content operations, Search Console/analytics, CRM pipeline, campaigns, social content | Crawl/index/schema/mobile/conversion checks; attribution and approval workflows pass |
| 8. Communications & automations | WhatsApp/email/SMS, durable scheduler/queue, reminders, inbox, automation builder, DLQ and replay | Consent, opt-out, timezone, duplicate prevention, retry, worker restart and webhook tests pass |
| 9. AI Copilot | Orchestrator, tools, approvals, evaluations, kill switch | AI safety evaluation and owner acceptance |
| 10. Production hardening | Monitoring, SLOs, tested backup restore, disaster recovery, security review, load/concurrency tests, SEO/analytics validation, pilot, runbooks | All release gates pass with evidence; no critical/high blocker |
| 11. Handover | Admin guide, technical guide, known limitations, ownership | Owner can operate and recover system |

## Additional implementation workstreams
- Backend architecture: complete module boundaries, ERD, OpenAPI, events, outbox, idempotency, authorization, observability and migration design before coding dependent modules.
- Automation platform: build durable job execution, delivery tracking, retries, dead-letter handling and consent checks before enabling business reminders.
- SEO/growth: ship technical SEO and conversion instrumentation with the public website foundation; content and local SEO depend on verified business facts and owner approval.
- Department completeness: each domain must pass its Definition of Done in DOMAIN-COMPLETENESS-MATRIX.md before being called complete.
- Production operations: staging parity, secrets, CI/CD, backups, restore drills, alerts and incident procedures are release prerequisites, not post-launch cleanup.

## Priority rule
Protect booking, payment, customer privacy and daily operations before advanced social automation or autonomous AI. No timeline commitment without evidence-based estimates.

## Owner-efficiency and growth feature sequencing

These capabilities are integrated into existing phases; they are not separate product launches or disconnected repositories.

| Capability | Planned phase | Dependency / exit evidence |
|---|---|---|
| Owner Command Center and daily briefing | Core operations + commercial core | Verified metric definitions, freshness, role filtering and exception tests |
| Customer retention workflows | Communications & automations | CRM identity, consent, visit history, opt-out and frequency-cap tests |
| Smart room/staff allocation | Core operations | Confirmed service requirements, staff skills/shifts, room/equipment map and concurrency tests |
| Social Media Studio | Digital presence & growth | Content rights, brand approval, provider capability review, OAuth scopes and per-channel sandbox evidence |
| Inventory/purchase assistant | Commercial core, then enhancement | Stock ledger, service consumption, suppliers, reorder rules and purchase approvals |
| Profit-leakage detection | Commercial core, then intelligence | Reconciled POS/ledger/stock data and explainable exception rules |
| Customer self-service | Digital presence & growth | Secure identity, booking policy enforcement, payment and privacy tests |
| Operations task orchestration | Core operations | Role/task model, room turnover and checklist acceptance tests |

Do not build speculative autonomous AI or paid external publishing before deterministic workflows, owner policies and provider access are validated. Each capability must pass the five-value review in the Master Product Blueprint.
