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


## India DPDP Act / Rules commencement and implementation planning — checked 2026-12-18

The Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 have a phased commencement schedule. The Gazette notifications dated 13 November 2025 do not bring every substantive obligation into force on one single date.

- Rules 1, 2 and 17–21 commenced on Gazette publication.
- Rule 4 commences one year after publication (13 November 2026).
- Rules 3, 5–16 and 22–23 commence eighteen months after publication (13 May 2027).
- Under the Act commencement notification, selected institutional/procedural provisions commenced on publication; section 6(9) and section 27(1)(d) commence after one year (13 November 2026); the listed substantive provisions including sections 3–17 and other specified sections commence after eighteen months (13 May 2027).

Primary sources:
- Official Gazette, DPDP Rules 2025: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- Official Gazette, Act commencement notification G.S.R. 843(E): https://www.meity.gov.in/static/uploads/2025/11/ (use the official notification reproduced in the Gazette; legal reviewer must verify exact instrument and current amendments)
- DPDP Act 2023: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- PIB / MeitY explanation: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014

### Product requirements to prepare now
1. Data inventory and purpose register for contact details, bookings, payment references, marketing preferences, staff records, customer notes, CCTV (if any), calls and AI transcripts.
2. Clear privacy notice and purpose-specific consent/notice versions; separate service fulfilment from marketing permission.
3. Consent/opt-out ledger by person, purpose and channel; propagate suppression to campaigns, automations and AI tools.
4. Data principal request workflow: access/correction/erasure/grievance intake, identity verification, response SLA and evidence.
5. Retention schedule per data category, legal hold and deletion/anonymization process; do not keep all customer notes indefinitely.
6. Processor/vendor register, contracts, data location, subprocessors, breach contact and deletion/return commitments.
7. Security safeguards: least privilege, MFA, encryption, audit logs, backup protection, incident response and breach escalation.
8. Children/minors handling and guardian-consent/legal-review gate before collecting or storing their personal data.
9. Treatment/skin/health-related notes must be minimized and separately access-controlled; do not reuse for marketing or general AI context.
10. AI/analytics data minimization, redaction, retention and provider training/retention terms must be reviewed before enabling features.

**Important:** This is implementation planning, not a legal compliance certification. The Act/Rules are phased; counsel should confirm applicable provisions, commencement, exemptions and business-specific duties before launch. Build toward the requirements now rather than waiting for the later commencement date.
