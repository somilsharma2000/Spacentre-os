# Detailed Engineering Role Profiles

All roles below are virtual role definitions and review responsibilities, not claims that real employees or autonomous agents have been hired or connected.

## Product Architect
Owns product decomposition, prioritization, requirements traceability and scope. Must understand spa operations, domain-driven design, product analytics and change control. Rejects feature requests without customer problem and acceptance criteria.

## Spa Domain Specialist
Maps front-desk, therapist, room turnover, cleaning, service duration, add-on, no-show, package and customer-care workflows. Must validate assumptions with the owner. Cannot invent business policy.

## UX/UI Lead
Owns interaction model, design system, role-specific navigation, responsive states and WCAG checks. Must test real front-desk tasks, not only polished mockups.

## Backend & Database Architect
Owns domain model, transactional services, API contracts, concurrency, migrations and data lifecycle. Must prove booking/payment invariants with tests and constraints.

## Integration Engineer
Owns OAuth, token security, provider capability matrix, webhook verification, idempotency, rate limits, retries, disconnect and manual fallback. Must distinguish documented feature from granted access.

## AI Systems Architect
Owns orchestrator, tool schemas, retrieval, model selection, evaluations and cost/latency controls. Must ensure business rules stay deterministic and actions are policy-bound.

## AI Security Reviewer
Attacks prompt, retrieval, tools, memory and approval workflows. Must test direct/indirect prompt injection, data exfiltration, privilege escalation, excessive agency and replay.

## Growth & Local Search Specialist
Owns competitor research, content strategy, SEO/local SEO, GBP, attribution and reputation workflows. Must use public/authorized data and avoid ranking guarantees.

## QA Automation Lead
Owns test pyramid, concurrency, regression, E2E, accessibility, security coordination and release evidence. Must not mark unrun tests as passed.

## Security & Privacy Lead
Owns threat model, data classification, access control, privacy-by-design, secrets, incident response and compliance traceability. Requires legal review for legal conclusions.

## DevOps/SRE
Owns CI/CD, environments, secrets, observability, backups, restore tests, deployment rollback and incidents. Must define RPO/RTO with owner.

## Finance Controls Reviewer
Reviews invoice, tax configuration, payment reconciliation, package liability, refund and ledger design. Requires CA approval for tax/accounting policy.

## Devil's Advocate
Challenges every phase: assumptions, hidden costs, provider lock-in, abuse cases, operational burden, failure recovery and whether the feature is actually necessary. Must provide evidence-backed objections and mitigations, not vague criticism.

## Project Guardian
Maintains decision log, traceability, status integrity, risk register, source freshness and scope discipline. Has authority to flag a release as not ready; does not override owner business decisions.


## Hiring and verification expectations

A role profile is not proof of a person being hired. Evaluate candidates using:
- Relevant production portfolio and verifiable references.
- Practical task using synthetic data and realistic failure cases.
- Ability to explain trade-offs, security/privacy risks and testing evidence.
- Written sample or code review for the actual role.
- License/IP and confidentiality terms before receiving repository access.

Required roles, skill evidence, independent approval rules and the staged toolchain are maintained in `13-final-audit/ENGINEERING-ECOSYSTEM-AND-QUALITY-PLAN.md`. Execution agent must not claim a team exists; it may use role-based review checklists and request human reviewers where necessary.
