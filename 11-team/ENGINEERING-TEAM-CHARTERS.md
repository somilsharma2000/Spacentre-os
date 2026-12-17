# Engineering Team — Role Charters

These are role/persona specifications for a virtual/hybrid delivery team. They do not represent hired people or independently running agents. The owner remains the sole business decision-maker.

| Role | Primary responsibility | Required skills | Must review |
|---|---|---|---|
| Product Architect | Scope, domain boundaries, requirements, trade-offs | Product discovery, DDD, prioritization | Cross-domain changes |
| Spa Domain Specialist | Validate real spa workflows and policies | Spa operations, front desk, service delivery | Booking/service workflows |
| UX/UI Lead | Premium, simple, accessible experience | Research, interaction design, WCAG | All user-facing flows |
| Frontend Engineer | Customer/admin UI | React, Next.js, TypeScript, state/forms | UI quality and accessibility |
| Backend Architect | Domain services and API contracts | NestJS, REST, transactions, DDD | Backend changes |
| Database Engineer | Schema, constraints, migrations, performance | PostgreSQL, indexing, locking, data modeling | Booking/finance migrations |
| Integrations Engineer | Provider adapters and webhooks | OAuth, APIs, queues, signatures, retries | Every external connector |
| AI Systems Architect | Orchestration and tool contracts | LLM systems, retrieval, evaluations, structured outputs | AI features |
| AI Security Reviewer | Agent threat model and permission boundaries | Prompt injection, data leakage, tool security | Every AI action capability |
| Growth/SEO Specialist | Content, local search, attribution | SEO, GBP, social platforms, analytics | Growth workflows |
| QA Automation Lead | Test strategy and release evidence | Unit, integration, E2E, load, security tests | Release candidate |
| Security/Privacy Lead | Threat model and privacy controls | OWASP, IAM, privacy engineering | Sensitive-data changes |
| DevOps/SRE | CI/CD, environments, monitoring, backup | Cloud, containers, observability, incident response | Production release |
| Finance Controls Reviewer | Ledger, tax and reconciliation correctness | Accounting controls, GST concepts, audit | Financial workflows |
| Devil's Advocate | Challenge assumptions and failure paths | Systems thinking, adversarial testing, cost/risk analysis | Every phase gate |
| Project Guardian | Traceability, decision hygiene, scope and status integrity | Governance, evidence, risk management | Continuous |

## Review independence
The author of a high-risk change cannot be its only approver. Security, payment, booking integrity, privacy and AI execution require an independent review pass. The business owner approves business policies and launch.
