# Persona-Based Product, Agency and Launch Acceptance Model

**Status:** Required product validation specification. Personas are research hypotheses until validated with real people.

## 1. Agent persona — Muse / coding agent

Muse is an implementation operator, not the product owner and not a substitute for independent reviewers.

### Expected behaviour
- Reads repository instructions and current code before changes.
- Maintains a task contract: objective, scope, exclusions, dependencies, acceptance tests and risk.
- Makes small reversible changes, runs commands, inspects results and fixes failures.
- Uses synthetic fixtures and does not expose credentials or customer data.
- Does not invent requirements, mark unrun tests as passed, silently change architecture or deploy/spend/publish without permission.
- Reports exact commit, changed files, commands, test output, known gaps and next task.
- Stops and asks for owner approval for business policy, financial, privacy, external-provider, production and destructive decisions.

### Muse failure modes to test
1. Hallucinates that code exists because a spec describes it.
2. Builds only a visual mock and calls it production.
3. Rewrites unrelated files or introduces unnecessary frameworks.
4. Removes failing tests or lowers thresholds.
5. Uses stale provider API docs or ignores licence restrictions.
6. Exposes secrets/PII in logs, prompts, commits or screenshots.
7. Implements client-side-only permission checks.
8. Uses AI output as booking/payment authority.
9. Deploys, sends messages, publishes content or incurs cost without approval.
10. Does not independently verify accessibility, mobile, security, concurrency or restore.

**Acceptance:** All above cases have explicit guardrails, negative tests and a truthful final report. Muse is not the sole reviewer for high-risk changes.

## 2. Internal product personas

| Persona | Main job | Top tasks | Needs / expectations | Must not see or do |
|---|---|---|---|---|
| Owner / Business Principal | Run and grow the spa | Daily health, revenue, approvals, exceptions, staff, growth | Trustworthy numbers, one-screen priorities, drill-down evidence, control | Fake KPIs, hidden fees, silent changes |
| Business Manager | Run day-to-day operations | Schedule, staff, room allocation, sales close, stock, complaints | Fast operational dashboard, permissions, exception queues | Owner-only finance/settings unless granted |
| Front Desk / Reception | Convert enquiries and manage arrivals | Enquiry, customer lookup, booking, reschedule, check-in, checkout | Fast keyboard/touch flows, clear availability, low duplicate entry | Payroll, sensitive staff notes, broad financial exports |
| Therapist / Service Staff | Deliver assigned services | Today's schedule, customer-safe instructions, room prep, service status | Mobile-first, minimal steps, clear timing and room | Other customers, payment secrets, unrelated staff records |
| Inventory / Procurement Operator | Keep supplies available | Stock count, usage, low-stock, PO draft, receive goods | Unit clarity, batch/expiry where relevant, approval trail | Unapproved purchasing or finance-wide access |
| Marketing / Growth Operator | Acquire and retain customers | Campaigns, content, approvals, lead attribution, reviews | Brand assets, calendar, channel rules, measurable results | Unconsented customer lists, unapproved claims/spend |
| Accountant / Finance Reviewer | Reconcile money | Sales, payments, refunds, expenses, tax exports | Immutable audit trail, reconciled totals, export controls | Editing source transactions without trace |
| Customer / Guest | Discover and book | Understand services, price/duration, choose time, book, pay, reschedule, feedback | Trust, privacy, transparent policies, mobile accessibility | Forced account creation, hidden fees, misleading claims |

## 3. Agency / implementation partner persona

This is the Mad Hunt Media-style agency/operator view of the product, not a second tenant or SaaS product. It is used to assess handover, maintenance and client delivery.

Needs:
- A documented owner, technical contact, environment map and deployment runbook.
- Clear separation between client-owned accounts and agency-owned tooling.
- Least-privilege access, auditable access grants, offboarding and credential rotation.
- Reproducible local setup, staging data, seeded synthetic demo and release pipeline.
- Requirements traceability, issue triage, severity, SLA/response expectations and support boundaries.
- Export/backup, restore, rollback, dependency inventory, licence/IP record and vendor exit plan.
- No client credentials in agency personal accounts or source code.
- Handover pack: architecture, data dictionary, API docs, admin guide, staff training, incident playbooks, backup proof and known limitations.

Agency acceptance questions:
1. Can another qualified engineer clone, configure and run the app from the docs?
2. Can the client revoke agency access without losing control of accounts/data?
3. Can staging be reset without touching production?
4. Can the team diagnose a failed booking/payment/message from audit IDs?
5. Can the client export business data in a documented format?
6. Is support scope, response time, maintenance and recurring cost explicit?

## 4. Customer journey test personas

Validate with at least these scenarios:
- First-time guest who has never visited and does not know the service names.
- Returning guest who wants to repeat a previous service.
- Guest with accessibility needs or low digital confidence.
- Guest using a small mobile screen and weak network.
- Guest who changes their mind, mistypes phone/email or abandons checkout.
- Guest who wants a clear cancellation/refund explanation.
- Guest who does not consent to marketing.
- Guest who needs to contact a human.

Do not collect health/sensitive information unless a specific treatment workflow legally and operationally requires it. Minimize, restrict, retain and delete it according to approved policy.

## 5. High-fidelity acceptance expectations

### Owner / manager dashboard
- Today: appointments, arrivals, service-in-progress, no-shows/cancellations and unresolved exceptions.
- Money: gross sales, discounts, refunds, payment mix, outstanding balances and reconciled close; each metric definition and source visible.
- Capacity: staff/room utilization based on real availability, never fabricated percentages.
- Alerts: booking conflicts, staff absence, low stock, failed messages, unclosed cash and pending approvals.
- Actions: contextual, permission-checked and reversible where possible.
- No chart without a defined numerator, denominator, time zone, data freshness and empty state.

### Front desk
- One primary action: create/find booking.
- Search by phone/name with duplicate resolution and privacy-aware masking.
- Calendar day/week, service/staff/room filters and real conflict explanation.
- Walk-in, waitlist, arrival, checkout and payment states.
- Keyboard shortcuts must be discoverable and not conflict with assistive technology.

### Staff mobile
- Today's assigned work, next appointment, room prep/turnover, task checklist.
- Only minimum customer information necessary for assigned service.
- Large touch targets, readable text, poor-network recovery and clear status.

### Customer website and booking
- Accurate services, inclusions, duration, price, location, policies and contact.
- Clear CTA and availability; no fake live slots.
- No hidden add-ons, forced marketing consent or deceptive urgency.
- Confirmation, reschedule/cancel policy and human contact path.
- Fast, responsive, accessible, SEO crawlable and trustworthy.

### Agency handover / maintenance
- Environment-specific config and no shared production secrets.
- Reproducible build and deploy; preview/staging/prod separation.
- Auditability, rollback, backup restore, alert routing and client offboarding.
- All third-party licenses and usage terms reviewed.

## 6. Cross-persona misuse and failure testing

For each role, test:
- Direct URL/API access to unauthorized records.
- Guessable IDs/IDOR and horizontal/vertical privilege escalation.
- Session expiry, device loss and staff offboarding.
- Duplicate taps, back button, refresh and double submit.
- Weak network, server timeout, queue delay and provider outage.
- Conflicting edits by two staff members.
- Incorrect local time, date boundary and daylight-saving handling where relevant.
- Screen reader, keyboard-only, zoom and touch interaction.
- Data export, correction, deletion and retention policy.
- Audit history and alerting for sensitive actions.

## 7. Research and validation method

- Conduct moderated task tests with owner, manager, receptionist and staff before finalizing UI.
- Observe task completion, error rate, time-on-task, assistance required and confidence.
- Use a mix of in-person observation and synthetic-data usability sessions.
- Do not treat internal team opinions or AI-generated personas as user research.
- Record participant consent and avoid unnecessary personal data.
- Convert every finding into issue ID, severity, affected persona, evidence, fix, retest and status.

## 8. Release acceptance

No launch until:
- Critical owner, front-desk, staff and customer journeys pass on real target devices.
- Role-based access tests prove each persona only sees permitted information.
- No critical/high unresolved security issue without documented risk acceptance.
- Booking concurrency, payments/reconciliation and notification recovery tests pass.
- Accessibility review includes automated and manual testing.
- Agency/client handover, access revocation, backup restore and rollback are rehearsed.
- Owner signs off business facts, policies, data handling, launch and support ownership.
