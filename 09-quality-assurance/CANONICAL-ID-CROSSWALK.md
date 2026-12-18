# Canonical ID Crosswalk — Domains, Screens, Workflows & Requirements

**Purpose:** Prevent parallel ID systems and duplicated requirements during the Spa OS upgrade.
**Authority:** Existing `COMPLETE-DOMAIN-DECOMPOSITION.md`, `ADMIN-PANEL-SCREEN-SPECIFICATION.md`, `CORE-WORKFLOWS.md`, `DATA-MODEL-AND-API-CONTRACTS.md`; new registries are indexes and must not silently replace them.

## 1. Existing canonical identifiers

- Business domains: D01–D22 in `05-business-domains/COMPLETE-DOMAIN-DECOMPOSITION.md`.
- Admin screens: S01–S22 in `04-experience-design/ADMIN-PANEL-SCREEN-SPECIFICATION.md`.
- Core workflow headings: A–F in `05-business-domains/CORE-WORKFLOWS.md` (not numbered WF IDs).
- API/data contracts: logical API families and entity groups in `03-architecture/DATA-MODEL-AND-API-CONTRACTS.md`; no final versioned OpenAPI operations or physical schema IDs verified.
- Existing requirement matrix was capability/test-category based. A first atomic catalogue is now allocated in `09-quality-assurance/ATOMIC-BUSINESS-REQUIREMENTS-REGISTER.md` (four IDs per domain, plus six cross-domain IDs). It is a controlled first pass, not yet exhaustive of every source clause.

WF-001…WF-036 are new workflow registry IDs linked to existing Core Workflow A–F and D01–D22. BS-D01-001…BS-D22-004 and BS-X-001…BS-X-006 are now allocated atomic requirement IDs. They supplement, not replace, source specifications. SCR-001… namespace must not be used; canonical screens are S01–S22.

## 2. Domain-to-screen crosswalk

| Domain | Existing domain authority | Primary existing screen(s) | Related layer |
|---|---|---|---|
| D01 Governance/config | COMPLETE-DOMAIN-DECOMPOSITION §D01 | S20, S01 | Shared Administration / Intelligence |
| D02 Brand/website/presence | §D02 | S16, S14 | Growth |
| D03 Customer identity/CRM/consent | §D03 | S04, S05 | Operations / Growth |
| D04 Leads/reception/calls/inbox | §D04 | S05, S03 | Growth / Operations |
| D05 Service catalogue/pricing | §D05 | S06, S03 | Operations |
| D06 Booking/availability | §D06 | S02, S03 | Operations |
| D07 Staff/workforce | §D07 | S07, S01 | Operations / Intelligence |
| D08 Rooms/equipment/facilities | §D08 | S08, S02, S09 | Operations |
| D09 Front desk/service delivery | §D09 | S09, S02, S04 | Operations |
| D10 POS/payments/refunds | §D10 | S10, S11 | Operations |
| D11 Finance/ledger/tax/reconciliation | §D11 | S11, S17 | Operations / Intelligence |
| D12 Packages/memberships/loyalty | §D12 | S13, S04, S10 | Operations / Growth |
| D13 Inventory/procurement | §D13 | S12, S01, S11 | Operations / Intelligence |
| D14 Marketing/Growth Studio | §D14 | S14, S16 | Growth |
| D15 Customer Success/reputation | §D15 | S15, S04 | Growth / Operations |
| D16 Communications/automation | §D16 | S18, S05 | Shared service / Growth |
| D17 Analytics/reporting | §D17 | S17, S01 | Intelligence |
| D18 AI Copilot/private assistant | §D18 | S21, S22 | Intelligence |
| D19 Integrations/partners | §D19 | S19 | Shared Administration |
| D20 Security/privacy/compliance | §D20 | S20, S04, S19 | Shared Administration |
| D21 Cloud/DevOps/reliability/DR | §D21 | S20, S19 | Shared Administration |
| D22 QA/monitoring/training/improvement | §D22 | S20, S01, S17 | Shared control / Intelligence |

This is a primary navigation crosswalk, not a statement that every workflow is fully covered by a single screen. A screen can serve several domains; one domain may have supporting subroutes.

## 3. New workflow registry crosswalk to existing Core Workflows

| New workflow IDs | Existing Core Workflows section | Source domain detail |
|---|---|---|
| WF-004, WF-005 | A. Lead-to-visit | D03/D04; LEAD-TO-CUSTOMER-LIFECYCLE |
| WF-007, WF-008, WF-009, WF-010, WF-011, WF-012, WF-035 | B. Booking-to-service | D05–D09; booking/resource/service state rules |
| WF-013, WF-014, WF-015, WF-016, WF-017, WF-018 | C. Checkout and finance | D10–D13; inventory/procurement/finance |
| WF-019, WF-021, WF-022, WF-023 | D. Customer retention | D03/D14–D16; consent and communication rules |
| WF-002, WF-020 | E. Content publishing | D02/D14; public content and publishing approval |
| WF-026, WF-027 | F. AI action | D18/D20; AI Brain Governance and Verification |
| WF-001, WF-003, WF-006, WF-024, WF-025, WF-028, WF-029, WF-030, WF-031, WF-032, WF-033, WF-034, WF-036 | Domain-specific lifecycle in D01–D22 | See domain sections, DATA-MODEL-AND-API-CONTRACTS and specialist specs |

The new workflow IDs are registry identifiers for indexing and acceptance. Preserve original A–F section headings. If a workflow is split or combined, record the mapping and version rather than silently changing the ID.

## 4. Requirement ID policy

The original domain decomposition uses stable domain IDs but no exhaustive atomic REQ-### catalogue was found in the reviewed canonical specification. The new `BS-Dxx-nnn` ranges are therefore reserved for future atomic requirements.

Rules:
1. Muse must extract every atomic shall/must requirement from domain, screen, workflow, security, integration and quality specifications.
2. Preserve source path + heading + original wording in a source column.
3. Assign one stable BS-Dxx-nnn only after deduplication and review.
4. Cross-link all applicable S## screens, WF IDs, API operation, entity/table, permission, event, failure and test IDs.
5. If the same rule applies across domains, use one BS-X-nnn cross-domain requirement and reference it from each domain.
6. Keep the original source requirement text; do not paraphrase away a constraint.
7. Conflicts are recorded as a decision item with owner, impact and superseded source. Do not choose silently.
8. A requirement is Verified only with reproducible implementation/test evidence and reviewer.

## 5. API and entity crosswalk status

The current API/data document is a logical blueprint. API family paths and entity names are candidates, not guaranteed endpoint or table names. Before physical schema/API coding:
- Build ERD with cardinalities, unique/check/exclusion constraints and indexes.
- Map entity ownership and field-level PII classification.
- Define OpenAPI operation IDs, schemas, stable errors, permissions and idempotency.
- Define event envelope, schema versions, outbox/inbox and webhook signatures.
- Define migration and seed-data strategy.
- Link each operation/entity to the S##, WF, BS requirement and test.

Do not infer final physical schema directly from the logical entity list.

## 6. Validation checklist
- [ ] All D01–D22 rows accounted for.
- [ ] All S01–S22 screens accounted for; public site routes separately mapped.
- [ ] Core Workflow A–F headings retained and linked to WF registry.
- [ ] Every WF ID has domain, actor, trigger, state, permissions, events, failures and tests.
- [ ] Every atomic requirement imported from source specs and mapped to tests.
- [ ] No duplicate or conflicting requirement/screen/workflow IDs.
- [ ] API/data operations are real contracts, not guessed from names.
- [ ] Independent Devil's Advocate review completed for booking, money, privacy, inventory and AI.


## 7. Atomic requirement allocation update
The first requirement register is now live at `09-quality-assurance/ATOMIC-BUSINESS-REQUIREMENTS-REGISTER.md`. It allocates four stable requirements per domain and six cross-domain invariants, each with acceptance and initial test IDs. MQ-01 must continue extracting any additional atomic clauses from all source documents and map them to these IDs or add new IDs only after duplicate/conflict review. Existing IDs must never be renumbered.
