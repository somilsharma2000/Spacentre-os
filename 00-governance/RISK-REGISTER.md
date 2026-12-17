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
