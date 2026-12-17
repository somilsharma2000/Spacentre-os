# Project Constitution

## Mission
Build a dependable, premium, spa-specific operating system for Black Scissor Spa. It must support the whole operating lifecycle—not merely a booking calendar—and keep the daily interface simple while the underlying workflows remain rigorous.

## Scope
Customer-facing website and booking; admin/front desk; customer CRM; staff, rooms and equipment; services and pricing; POS and payment reconciliation; packages and memberships; inventory; marketing and reputation; communication; analytics; automations; controlled AI Copilot; integrations; security, compliance and operations.

## Explicit non-goals for this release
- No SaaS or multi-tenant platform architecture unless the owner later approves a new decision.
- No assumption that external accounts, API access or credentials already exist.
- No autonomous financial, legal, clinical, refund, pricing or paid-ad decisions.
- No diagnosis or treatment suitability decisions by AI.
- No fake demo data presented as live business data.
- No scraping private competitor/customer data or bypassing platform restrictions.

## Truth and evidence rules
1. Label every statement as verified fact, sourced claim, assumption, recommendation, or open question.
2. Attach source URL, publisher, access date and scope to external claims.
3. Prices, tax rates, API permissions and platform capabilities are time-sensitive; recheck before implementation and launch.
4. Distinguish planned, designed, implemented, tested, verified, released and monitored.
5. Never claim a test ran unless its output is recorded.
6. Never claim an integration is connected until OAuth/credentials, scopes and a live health check are verified.
7. Never claim production readiness without passing release gates and owner acceptance.

## Decision authority
- Product/business owner: the user.
- Main implementation agent: Muse, when explicitly engaged by the owner.
- Project guardian: enforces scope, traceability and evidence.
- Devil's Advocate: challenges assumptions, failure paths, security, cost and operational feasibility.
- Independent reviewer: must not approve their own high-risk changes.

## Change control
Material decisions require a decision record with context, options, rationale, consequences, owner and date. Superseded decisions remain in history and are clearly marked. Do not silently rewrite approved decisions.

## Quality bar
Correctness before breadth; deterministic business rules before AI; graceful failure before automation; least privilege before convenience; accessible and calm UX; tested recovery; no dead controls; no hidden recurring cost.

## Definition of done
A feature is done only when requirements, UX states, permissions, data model, API contract, failure handling, tests, audit events, documentation and acceptance evidence are complete. External dependencies may remain clearly marked blocked, never simulated as connected.
