# Security, Privacy & India Compliance Baseline

This is an engineering checklist, not legal advice. Obtain review from qualified Indian counsel and a CA before production.

## Security baseline
- Threat model and data-flow diagram before sensitive workflows.
- MFA for owner/admin; secure session rotation and revocation.
- RBAC plus resource/object-level authorization on every API.
- Input validation, output encoding, CSRF protection where applicable, rate limits and abuse controls.
- Encryption in transit and at rest; managed secrets; key rotation.
- Secure file uploads: type/size checks, malware scanning where feasible, private object access and signed URLs.
- Webhook signature verification, replay protection and idempotency.
- Audit logs for privileged actions; tamper-resistant retention.
- Dependency scanning, secret scanning, SAST/DAST and patch process.
- Backup encryption and tested restoration.
- No production PII or secrets in Git, test fixtures, AI prompts or telemetry.

## Privacy controls
- Data inventory and classification.
- Purpose-specific notice and consent records.
- Consent withdrawal and channel opt-out enforcement.
- Access/correction/erasure/export request workflow.
- Retention schedule and secure deletion.
- Processor/vendor register and data-sharing review.
- Breach detection, escalation and response playbook.
- Separate sensitive service/health notes from marketing segmentation and general AI context.
- Minimize collected data; do not collect medical details unless necessary and legally reviewed.

## India-specific checks
- DPDP Act and Rules have phased commencement; verify exact provisions and dates from official Gazette/MeitY before release.
- Confirm applicable GST classification and rate for each spa service/product with CA. Government FAQ states 5% without ITC for beauty and physical well-being services including specified categories; do not assume every spa treatment is automatically classified identically.
- Configure tax code, rate, effective date, inclusive/exclusive price and ITC treatment; never hardcode a universal tax rate.
- Review consumer protection, e-commerce, invoicing, employment, payment and messaging requirements as applicable.

## Required references
- MeitY: https://www.meity.gov.in/
- India Code: https://www.indiacode.nic.in/
- GST Council: https://gstcouncil.gov.in/
- PIB FAQ: https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- OWASP GenAI: https://genai.owasp.org/llm-top-10/
