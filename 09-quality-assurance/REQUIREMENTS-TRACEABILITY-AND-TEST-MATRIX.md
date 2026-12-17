# Requirements Traceability & Test Matrix

**Status:** Test design baseline; execution evidence does not yet exist.

Every requirement must link to business outcome, actor, screen, API, data entity, permission, event, automation, failure mode, test, owner acceptance and release evidence.

| Domain | High-risk tests | Required evidence |
|---|---|---|
| Identity/access | IDOR, privilege escalation, session expiry, MFA recovery | permission matrix and security review |
| Customer/CRM | duplicate identity, wrong merge, opt-out, privacy export/erase | integration/privacy tests |
| Booking | same-slot race, staff/room conflict, hold expiry, DST, reschedule race | real PostgreSQL concurrency suite |
| Payments | duplicate webhook, browser close after capture, refund timeout, settlement mismatch | gateway sandbox and reconciliation |
| Finance | tax version, split tender, reversal, cash close, rounding | CA-reviewed cases and ledger invariants |
| Workforce | leave/shift conflict, commission, payroll export | role tests and reconciliation |
| Inventory | concurrent consumption, negative stock, return, count variance | stock ledger reconciliation |
| Messaging | opt-out race, duplicate send, timeout, webhook reorder | provider sandbox and DLQ replay |
| Automation | worker crash, retry storm, loop, timezone/quiet hours | restart and idempotency tests |
| SEO/website | canonical, robots, sitemap, schema, links, mobile booking | crawl report and conversion tests |
| Social | partial failure, token expiry, duplicate publish, quota | per-channel test evidence |
| AI | prompt injection, unauthorized tool, repeated action, fabricated metric, budget cap | versioned evaluation suite |
| Security/privacy | injection, CSRF, upload abuse, export abuse, secret leak | SAST/DAST, scans and penetration report |
| Operations | DB/queue outage, restore, rollback, alert delivery | restore drill and incident simulation |

## Test layers
Unit; real-PostgreSQL integration; API contract; E2E; concurrency; security; AI evaluation; performance; recovery/restore/rollback.

## Evidence format
Requirement ID, test ID, commit SHA, environment, DB/provider version, synthetic dataset version, timestamp, result, report/log URL, reviewer, limitation and defect link.

A green unit suite or screenshot does not establish production readiness. Critical workflows require integration, concurrency, E2E, security and recovery evidence.

## Owner-efficiency feature acceptance tests

| Capability | Acceptance evidence required |
|---|---|
| Owner Command Center | Every KPI has a definition, source, freshness timestamp, role filter and empty/error state; no fabricated values |
| Customer retention | Consent and suppression rechecked at send time; opt-out, frequency cap, duplicate and stale-customer tests |
| Smart allocation | Concurrent booking attempts cannot double-allocate staff, rooms or equipment; recommendations never bypass final validation |
| Social Media Studio | Draft/approval/publish states distinct; token expiry and partial channel failure do not duplicate successful posts |
| Inventory/purchase assistant | Stock movement reconciles; reorder suggestions explain thresholds; purchase requires authorized approval |
| Profit-leakage detection | Every alert links to source records and calculation; false-positive review; no automatic ledger mutation |
| Customer self-service | Customer can access only own records; policy and payment validation enforced server-side |
| Operations task orchestration | Task assignment, completion evidence, overdue escalation, role restrictions and audit events verified |

### Cross-feature quality rule
A feature is not accepted until its canonical module, permissions, shared data model, contextual entry points, failure/recovery path, accessibility and support burden are reviewed. Five-value review must record evidence or explicitly mark the value **Not yet measured**.
