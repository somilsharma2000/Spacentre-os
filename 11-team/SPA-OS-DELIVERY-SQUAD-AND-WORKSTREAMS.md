# Black Scissor Spa OS — Delivery Squad, Workstreams & Review Model

**Scope:** Deliver the single-business Black Scissor Spa OS. This defines capabilities/workstreams, not claims that these people are hired or that Muse can replace accountable human approvals.
**Operating model:** Parallelize independent discovery/specification/design tasks; serialize shared-schema, booking, payment, migration and release-critical changes.

## Accountable roles

| Role | Responsibility | Must review / approve |
|---|---|---|
| Product Owner (business owner) | Outcomes, priorities, policy and scope | Business rules, pricing, public claims, irreversible actions, release |
| Spa Operations SME / Manager | Real service flow, staff/room capacity, hygiene, exceptions | Booking, check-in, service delivery, shift/room workflows |
| Product Manager / Business Analyst | Requirements, domain boundaries, workflow maps, acceptance criteria | Requirement completeness and traceability |
| Solution Architect | Architecture, boundaries, ADRs, integration and data contracts | Cross-domain design, migrations, shared contracts |
| UX Researcher | Interviews, task tests, usability evidence | Journey findings and usability acceptance |
| UX/UI & Design System Designer | Information architecture, responsive flows, components and accessibility | High-fidelity designs and visual QA |
| Brand/Art Director | B3 asset integrity, creative direction, photography and public brand | Brand assets and public-facing creative |
| Frontend Engineer | Next.js/React/TypeScript implementation | UI behavior, performance, accessibility |
| Backend Engineer | APIs, domain services, transactions, authz and eventing | Critical domain logic and API contracts |
| Data Engineer / DBA | Relational model, migrations, indexes, backup and reconciliation | Schema/migration and data integrity |
| QA Automation Engineer | Unit/integration/E2E/concurrency/regression | Test coverage and release evidence |
| AppSec / Privacy Specialist | Threat model, auth, data rights, secrets, security tests | Security/privacy release gate |
| DevOps / SRE | CI/CD, environments, observability, incident and recovery | Deployment, restore and rollback evidence |
| AI Engineer / Evaluator | Retrieval, tool policy, evals, cost/latency and guardrails | AI release gate; cannot approve own privileged tool policy |
| Integration Engineer | Payment, messaging, Google/social/provider adapters | Provider scopes, webhook and reconciliation tests |
| Finance/CA reviewer (qualified external if needed) | Tax/invoice/accounting interpretation | Tax, ledger, financial close and statutory treatment |
| Legal/privacy advisor (as needed) | Applicable legal terms, consent, retention and notices | Legal interpretation; do not ask Muse to invent legal advice |
| Independent Devil's Advocate Reviewer | Challenge assumptions, failure paths, incentives, abuse and operational burden | Booking, money, privacy, inventory, automation and AI actions |

## Workstreams

### WS-01 Product & Spa Operations Discovery
Inputs: owner/manager interviews, actual service menu, hours, staff, skills, shifts, rooms, equipment, policies. Outputs: validated business rules, glossary, decision log, unresolved-owner-input register.

### WS-02 Brand, Public Website & Customer Experience
Inputs: approved B3 master, accepted photography, verified business facts. Outputs: asset catalogue, public journeys, responsive screens, SEO/content evidence, enquiry/booking experience.

### WS-03 Operations Core
Customers, services, availability, bookings, staff/resources, check-in, service sessions and room turnover. Owns transactional invariants and the first real vertical slice.

### WS-04 POS, Finance & Inventory
Invoices, payment state, refunds, ledger, cash close, stock movements, procurement and reconciliation. Requires independent finance/CA review where tax/accounting judgement applies.

### WS-05 Growth & Customer Success
Leads, reception, campaigns, social drafts, communications, feedback, complaints, reputation and retention. Consent and suppression are shared security invariants.

### WS-06 Platform, Data & Integrations
Database, API contracts, auth/session/RBAC, audit, outbox/inbox, queue, adapters, backup/restore, observability and secrets.

### WS-07 AI & Intelligence
Analytics definitions, source lineage, forecasts, anomaly alerts, Copilot and private owner assistant. Starts after source-of-truth APIs, permissions, audit and deterministic workflows exist.

### WS-08 Quality, Security & Release
Requirements traceability, test automation, accessibility, performance, security, recovery, UAT, runbooks and release gates. Independent review required for critical areas.

## Parallelization plan

Parallel-safe early work:
- WS-01 discovery register and decision questions.
- WS-02 brand/website design and verified-content inventory.
- WS-08 requirement/test mapping and threat model.
- WS-06 architecture review and data/API contract reconciliation (no conflicting schema writes).

Serialize:
1. Agree canonical entities, IDs, domain ownership and permission model.
2. Freeze versioned data/API/event contracts.
3. Build authentication, audit, migrations and platform primitives.
4. Implement service catalogue and staff/room/equipment availability.
5. Implement transactional booking and concurrency tests.
6. Implement front desk/service delivery.
7. Implement POS/payment/ledger and reconciliation.
8. Implement inventory/procurement and finance reporting.
9. Add growth/communications with consent and durable queue controls.
10. Add analytics, then AI read-only, then approved AI actions.
11. Complete integrations, recovery drills, UAT and controlled release.

No two workstreams may independently invent or mutate the same canonical entity/schema. Use ADRs and contract owners; resolve conflicts before parallel merges.

## Devil's Advocate review checklist
For every material feature, ask:
- What is the real user/business problem, and is this duplicate functionality?
- What happens if the user double-clicks, refreshes, goes offline, closes the tab or retries?
- What if two staff act at once or a resource becomes unavailable?
- Can the action lose money, stock, a booking, customer trust or private data?
- Can a role access another customer's/staff member's information?
- Can automation loop, spam, send after opt-out or retry an irreversible action?
- What happens when provider/API/model/queue/database fails?
- Can a human understand, override and recover the workflow?
- What recurring cost, training burden and operational owner are introduced?
- What evidence would falsify the success claim?

Reviewers must record findings as Blocker / High / Medium / Low with reproduction steps, affected requirement IDs, owner and due date. Author cannot self-close a critical finding.

## Human approval boundaries
Owner approval required for business policies, prices, refunds/approval thresholds, public content/claims, live provider connections, paid services, data migrations with destructive impact, production deployment, publishing/listing changes and launch. Qualified CA/legal review is required where applicable. Muse may prepare evidence and proposed changes but must not impersonate these reviewers.

## Muse task assignment template
Every task card names one accountable workstream, one implementation owner, reviewer(s), exact scope, dependencies, requirement/workflow/screen IDs, acceptance tests, stop conditions, rollback and evidence. Keep PRs small and vertical; update canonical docs and status in the same PR. Never mark a capability complete from a plan or screenshot.

## Delivery dashboard fields
Workstream; owner; reviewer; priority; dependency; requirement IDs; status; blocked reason; PR/commit; CI; test report; security/accessibility review; owner decision; next action. Status follows Planned → Designed → Implemented → Tested → Verified → Released → Monitored.
