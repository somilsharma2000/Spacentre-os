# OS Upgrade Documentation Change Log — 2026-12-18

## Scope
Add a controlled upgrade framework without replacing existing product specifications or changing runtime application code.

## Added
- `13-final-audit/MASTER-OS-UPGRADE-AND-IMPLEMENTATION-PLAN.md`
- `05-business-domains/DOMAIN-INTELLIGENCE-AUTOMATION-MATRIX.md`
- `13-final-audit/MUSE-QUALITY-AND-CREATIVE-DIRECTION-HANDBOOK.md`
- `13-final-audit/MUSE-TASK-CARD-TEMPLATE.md`
- Updated `MUSE-START-HERE.md` to make the new execution controls mandatory.

## Decisions preserved
- Dedicated single-business Black Scissor Spa OS first; reusable framework extraction only after proof.
- Repository remains PUBLIC by owner decision. Keep secrets, customer/staff PII and production records out of Git.
- B3 remains the previously owner-approved logo master. The most recent malformed generated logo attempt is rejected; it must not replace B3.
- Existing architecture, domain specifications and implementation-status honesty are preserved.
- No merge, deployment, provider connection, purchase or external publishing authorized.

## Not changed / not claimed
- No application runtime code, database, backend, auth, integrations or live business workflows were implemented by this documentation update.
- No logo or photography binaries were generated, replaced or claimed ingested.
- No tests or CI run are claimed by this documentation-only change.

## Next agent task
Muse must inspect the latest branch and current CI, reconcile any stale conflicting instructions, then work in bounded dependency-safe tasks using the task card. Do not begin unrestricted full-product implementation until business discovery, architecture and first vertical-slice gates are met.



## Additional architecture and traceability upgrade — 2026-12-18

Added to branch `docs/master-os-muse-execution-upgrade`:
- `05-business-domains/WORKFLOW-REGISTRY.md` — 36 canonical spa workflows, shared event/invariant and recovery rules.
- `04-experience-design/THREE-LAYER-EXPERIENCE-ARCHITECTURE.md` — role-based experience, journeys, screen contract and usability targets.
- `03-architecture/THREE-LAYER-NAVIGATION-AND-INFORMATION-ARCHITECTURE.md` — navigation, D01–D22 module ownership and cross-layer data paths.
- `09-quality-assurance/22-DOMAIN-REQUIREMENTS-TRACEABILITY-MASTER.md` — master traceability baseline for all 22 spa domains.
- `09-quality-assurance/BENCHMARK-TO-TEST-TRACEABILITY.md` — proposed metrics, methods, gates and evidence format.
- `11-team/SPA-OS-DELIVERY-SQUAD-AND-WORKSTREAMS.md` — specialist team roles, parallel/serial workstreams, approval boundaries and Devil's Advocate checklist.
- README and MUSE-START-HERE updated with required reading and execution constraints.
- Three-layer audit updated to distinguish documentation gaps now addressed from remaining implementation/evidence gaps.

No runtime application code, database, backend, authentication, integrations or live business workflows were implemented by this update. No CI/test run is claimed. Planning IDs are not production contracts until reconciled with existing specifications.


## Technical and business-model alignment upgrade — 2026-12-18
- Added `03-architecture/TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md` with single-business modular monolith recommendation, PostgreSQL/ORM/queue/auth/validation/UI/testing/accessibility/observability choices, no-go list and adoption gate.
- Added `05-business-domains/CRITICAL-WORKFLOW-STATE-MACHINES.md` covering booking/resource, payment, customer/consent, stock, communications, AI and service session lifecycles.
- Added `00-governance/OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md` with 24 real-world decisions and activation controls.
- Added `04-experience-design/ASSET-INGESTION-AND-PROVENANCE-RUNBOOK.md` for exact accepted asset ingestion without logo redraw/regeneration.
- Updated decision/risk/status registers, README, MUSE-START-HERE and MUSE-EXECUTION-PACK. Current handoff branch is explicitly named.
- Web research references include official Next.js authentication/testing/production guidance, PostgreSQL constraints/transactions, Prisma-vs-Drizzle, pg-boss and Playwright accessibility. Recommendations are not installed dependencies or live test results.
- No runtime application code, provider connection, production data, package installation or CI pass is claimed.


## Business-model and execution queue addition — 2026-12-18
- Added business-model validation and MVP boundary; explicitly keeps Phase 1 single-business, spa-first, not multi-tenant SaaS or a consumer marketplace.
- Added MQ-01…MQ-08 Muse execution queue with dependencies, skills, acceptance gates and parallel/serialized work rules.
- Reviewed Fresha and Zenoti public feature pages as vendor-authored capability references only; no vendor performance claims copied as independent benchmarks.
- Remaining gaps and non-implementation status are explicitly recorded in the three-layer audit.
