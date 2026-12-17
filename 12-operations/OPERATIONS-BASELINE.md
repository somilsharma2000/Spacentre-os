# Operations Baseline

## Environments
Local → CI → Staging → Production. Use separate credentials, databases and provider apps. Production data must not be copied into development without an approved, minimized and protected process.

## Observability
Track request IDs, job IDs, provider event IDs, booking IDs and payment references without logging secrets or unnecessary personal data. Monitor latency, error rates, queue lag, failed webhooks, booking conflicts, payment reconciliation gaps, integration health, AI tool denials and spend.

## Backup & recovery
Define RPO/RTO with owner before launch. Encrypt backups, restrict access, retain according to policy and perform scheduled restore drills. A backup that has never been restored is unverified.

## Incident response
Detect → classify severity → contain → preserve evidence → recover → communicate → root-cause analysis → corrective action → verify. Maintain owner escalation contacts and provider support paths.

## Cost control
Set monthly budgets and alerts for hosting, database, object storage, queue, messaging, payment fees, AI inference, media generation, monitoring and backups. Track usage by feature/provider. Do not assume a free tier is suitable for production.
