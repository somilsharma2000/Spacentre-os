# Quality & Release Gates

## Status vocabulary
Planned → Specified → In Progress → Implemented → Tested → Verified → Released → Monitored.
Never skip statuses or infer one from another.

## Test layers
- Unit: domain rules, validation, state machines.
- Integration: database transactions, provider adapters, webhooks, queue/outbox.
- E2E: customer booking, front desk, service completion, checkout and daily close.
- Concurrency: booking and inventory contention.
- Security: auth, object authorization, privilege escalation, injection, SSRF, file uploads, secrets.
- AI: prompt injection, tool misuse, privacy, approval bypass, duplicate actions and hallucination.
- Performance: realistic peak booking and reporting workloads.
- Accessibility: WCAG 2.2 AA target.
- Recovery: backup restore, queue replay, provider outage and incident drills.

## Release blockers
- Any double-booking or duplicate financial capture.
- Cross-customer data exposure or unauthorized staff/AI action.
- Critical/high unresolved security issue without accepted mitigation.
- No verified backup restore.
- No audit trail for sensitive actions.
- Core business operations require AI to function.
- Integration failure has no recovery/manual path.
- Tax and invoice behavior lacks CA/business sign-off.
- Owner has not accepted policies and business configuration.

## Evidence required
CI run URL, test report, commit SHA, environment, test data type, reviewer, known limitations and rollback plan. “Looks good” is not evidence.
