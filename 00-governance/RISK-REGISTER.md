# Risk Register

| ID | Risk | Impact | Mitigation / evidence required | Status |
|---|---|---|---|---|
| R-001 | Incorrect operational configuration despite owner-reported baseline | High | Treat 3 rooms/5 staff and service categories as owner-reported facts; confirm actual staff skills/shifts, room map, service catalogue, durations, policies and hours before activation | Open |
| R-002 | Double-booked staff/room/equipment | Critical | DB-level conflict prevention, transactions, concurrency tests | Open |
| R-003 | Payment captured but booking not confirmed | Critical | Independent payment/booking state machines, webhook reconciliation | Open |
| R-004 | Duplicate/out-of-order webhooks | High | Event IDs, idempotency, replay-safe handlers | Open |
| R-005 | Customer health/sensitive data exposed to marketing or AI | Critical | Data classification, consent, scoped access, minimization | Open |
| R-006 | AI performs unauthorized action | Critical | Per-tool and per-action authorization, approvals, kill switch | Open |
| R-007 | Prompt injection / untrusted content controls AI | High | Treat external content as data; tool allowlists and policy enforcement | Open |
| R-008 | API access denied or platform feature unavailable | High | Capability discovery, adapter abstraction, manual fallback | Open |
| R-009 | API/provider pricing changes | Medium | Usage budgets, pricing review, provider-neutral adapters | Open |
| R-010 | Tax classification is wrong | High | CA sign-off; effective-dated configurable tax rules | Open |
| R-011 | Data loss or ransomware | Critical | Encrypted backups, restore drills, least privilege | Open |
| R-012 | Public repository leaks business secrets | High | No secrets/PII in Git; switch to private if required; secret scanning | Open |
| R-013 | Scope becomes unmanageable | High | Phase gates, MVP prioritization, change control | Open |
| R-014 | Fake metrics or demo data mistaken for live | High | Explicit data provenance and demo banners | Open |
| R-015 | AI-generated content violates brand/platform rules | Medium | Brand checks, human approval, platform-specific validation | Open |


| R-016 | Incorrect business address or local identity inferred from profile/public lookalike | High | Keep location UNVERIFIED; extract original signboard/banner only when accessible and obtain owner approval before public use | Open |
| R-017 | Documentation-only progress mistaken for working software | Critical | Require executable source, reproducible build, tests, staging evidence and owner UAT; audit repo tree and release gates | Open |
| R-018 | Agent introduces excessive frameworks/tools or insecure dependencies | High | Evaluate necessity, maintenance, licence, advisories, data exposure and operational burden before adoption | Open |
| R-019 | AI-generated creative fabricates spa premises, reviews, offers or treatment claims | High | Brand DNA negative rules, approved source facts, human approval and creative QA scorecard | Open |
| R-020 | AI pentest tool targets systems outside authorization scope | Critical | Written authorization, explicit target allowlist, staging-only default and human supervision | Open |
| R-021 | Team capability gaps or author self-approves high-risk work | High | Independent review for security, privacy, finance, booking integrity and AI action changes | Open |


| R-022 | Signboard text or contact details may be misread / stale | Medium | Preserve source transcription, separate adjacent signboard numbers, verify map pin and phone ownership with owner before publishing or enabling customer contact | Open |


| R-023 | Brand asset source missing from Git tree | Medium | Recover exact owner-approved reference from authorized attachment/library; preserve original; never substitute an unrelated logo; owner approval and provenance required before final export | Open |
| R-024 | Website and admin data diverge through duplicated databases | Critical | One authoritative backend; shared domain APIs; field ownership, outbox/inbox, idempotency, reconciliation and E2E sync tests | Open |
| R-025 | Google review display/response violates platform terms or fabricates social proof | High | Official permitted API or compliant official link/embed only; human approval; no scraping, gating or invented review content | Open |
| R-026 | Integration sync overwrites canonical booking/payment/consent data | Critical | Explicit field ownership, version checks, conflict queue, append-only audit and reconciliation; never silent last-write-wins for money/booking/consent | Open |
| R-027 | Public website publishes unverified location, hours, service, price or treatment claims | High | Owner evidence/approval gate and publication checklist; keep unconfigured facts hidden or clearly unavailable | Open |
| R-028 | Agency-style team chart is mistaken for actual staff/agents | Medium | Label roles as capabilities; report actual tool/agent instantiation only with runtime evidence; independent human approval for high-risk work | Open |


| R-029 | Technology sprawl increases cost and operational burden | High | Use single-business modular monolith, one ORM, one queue strategy, dependency adoption ADR, license/advisory review and measured need; no premature microservices/Redis/Kubernetes | Open |
| R-030 | Incomplete booking/payment state transitions cause paid-but-unconfirmed or double allocation | Critical | Implement separate booking/payment state machines, DB constraints, idempotency, webhook reconciliation and real PostgreSQL concurrency tests | Open |
| R-031 | Unknown owner configuration is silently replaced by plausible defaults | High | Use Owner Discovery Register; draft/unconfigured state; explicit owner/CA/legal activation gates | Open |
| R-032 | Asset ingestion or crop changes approved B3 artwork | High | Immutable source preservation, SHA-256, crop provenance, no redraw/vector trace/recolour; visual owner comparison | Open |
| R-033 | New documentation IDs conflict with older canonical requirement/screen IDs | High | Reconcile ID mapping before implementation; preserve existing IDs and record supersession/mapping | Open |
