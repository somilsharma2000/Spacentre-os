# UX Research & Usability Validation Plan — Black Scissor Spa OS

**Status:** Test protocol ready for field use; no user sessions have been conducted.
**Scope:** One spa with a small owner/manager/front-desk/staff team. Validate actual tasks before optimizing visual polish.

## 1. Research questions
- Can reception create/find a customer and book a correct service without conflict or repeated data entry?
- Can staff see their own day, room readiness and required service steps quickly?
- Can a manager understand capacity, absences, blocked rooms and unresolved exceptions?
- Can the owner reconcile sales/collections and understand exceptions without false metrics?
- Can customers discover verified services and submit a clear booking request without mistaking a request for confirmation?
- Does the UI reduce operational effort versus the current real process?

## 2. Participants and safeguards
Recruit actual owner, manager, front-desk user, therapist/staff and a small number of customers when available. Do not assume these roles are currently staffed. Use synthetic records for research; no real customer or sensitive treatment data in screenshots, recordings or prototype analytics. Obtain informed permission for any session recording; default to notes without recording.

## 3. Critical tasks

| ID | Persona | Task | Success condition |
|---|---|---|---|
| UX-001 | Reception | Find existing customer or create a new lead safely | Correct record found/created; no duplicate merge guess |
| UX-002 | Reception | Book a service for a selected date/time | Correct staff/room/equipment and buffers; truthful pending/confirmed state |
| UX-003 | Reception | Handle a walk-in or late arrival | Queue updated; conflict and policy shown; no silent overbooking |
| UX-004 | Reception | Check in and hand off a customer | Correct booking/customer; necessary context only |
| UX-005 | Staff | See today's assigned appointments and room readiness | Only own permitted work visible; next action clear |
| UX-006 | Staff | Complete service and room turnover checklist | Session and room states distinct; missing checklist blocks release |
| UX-007 | Reception | Complete checkout with cash/UPI/payment status | Correct total; unknown payment not shown as paid |
| UX-008 | Manager | Resolve staff absence or room maintenance conflict | Safe reallocation options; original booking preserved |
| UX-009 | Owner | Review daily close and settlement variance | Formula/source/freshness visible; unexplained variance surfaced |
| UX-010 | Owner | Review campaign/automation approval | Audience, consent, template, budget and side effect clear |
| UX-011 | Customer | Browse service information and submit booking request | Verified content only; request vs confirmation distinction obvious |
| UX-012 | Owner | Inspect AI recommendation evidence and approve/decline draft | Sources and impact visible; no action executes without approval |

## 4. Session protocol
1. Explain research purpose and obtain consent.
2. Give a realistic scenario without coaching.
3. Ask participant to think aloud, but do not lead them to the expected control.
4. Record completion, time, errors, assistance, confidence and recovery.
5. Ask what was confusing, what they expected and what they would do offline.
6. Repeat critical tasks after design changes.
7. Separate usability defects from missing business policy or missing backend capability.

## 5. Metrics and proposed acceptance
- Task completion rate = completed tasks / attempted tasks.
- Critical error rate = errors that could create wrong booking, wrong customer, money/data exposure or missed safety handoff.
- Time-on-task: median and p90, with participant role and experience.
- Recovery rate: user recovers from error without staff/admin intervention.
- Assistance count and training time.
- System usability questionnaire may be used as supplemental sentiment, not a substitute for task evidence.

Proposed pilot target: ≥90% completion on critical tasks and zero critical errors in moderated testing. This is an internal target, not a result or industry certification. Set minimum participant/sample plan with researcher; for a very small team, report individual observations and limitations rather than claiming statistical generalization.

## 6. Accessibility and device matrix
Test 360px, 390px and 430px mobile; tablet; 1366px and 1920px desktop. Include keyboard-only, visible focus, screen-reader labels/announcements, 200% zoom, reduced motion, contrast, touch target and form error handling. Automated axe checks supplement manual review; they do not prove WCAG conformance.

## 7. Prototype and screen mapping
Use canonical admin screen IDs S01–S22 from `ADMIN-PANEL-SCREEN-SPECIFICATION.md`. Public pages are mapped in the website sitemap. Do not invent a parallel SCR identifier set. Prototype must use approved B3 and real visual tokens; synthetic records must be clearly marked. High-fidelity screens should cover the critical flows before decorative secondary screens.

## 8. Findings and prioritization
Each finding records ID, participant role (pseudonymous), task, observed behaviour, severity, evidence, root cause, requirement/screen/workflow IDs, recommendation, owner and retest status.
- P0: critical booking/payment/privacy/safety failure; block affected release.
- P1: task cannot complete or causes serious operational error; block affected flow.
- P2: significant friction with viable workaround; fix before pilot or owner-accept dated plan.
- P3: minor polish; backlog.

## 9. Exit criteria
- All critical tasks attempted by intended roles.
- No unresolved P0/P1 usability defects in pilot scope.
- Findings mapped to atomic requirements and S## screens.
- Accessibility issues reviewed and resolved/accepted with evidence.
- Owner and staff sign-off recorded; training and manual fallback documented.
- No claim of “validated UX” until sessions and retests actually occur.
