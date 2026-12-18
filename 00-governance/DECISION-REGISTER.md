# Decision Register

| ID | Decision | Status | Rationale / constraints |
|---|---|---|---|
| DEC-001 | Build for Black Scissor Spa as a single business | Approved | User explicitly chose a dedicated OS; do not build multi-tenant SaaS now. |
| DEC-002 | Repository is `somilsharma2000/Spacentre-os` | Approved | Confirmed by owner; GitHub account has push permission. |
| DEC-003 | Repository is the single source of truth | Approved | Consolidate decisions, research, specs and evidence here. |
| DEC-004 | Use a modular-monolith-first backend unless repo evidence justifies otherwise | Proposed | Keeps transactional workflows coherent and avoids premature distributed systems. |
| DEC-005 | PostgreSQL is preferred for transactional booking/finance data | Proposed | Relational integrity, transactions and concurrency constraints are important. |
| DEC-006 | AI is a controlled orchestration layer, not an unrestricted autonomous operator | Approved principle | Least privilege, action-level authorization, approval and audit are mandatory. |
| DEC-007 | Real account/API connections will be performed by owner later through an Integrations Hub | Approved | Build adapters and contracts without pretending accounts are connected. |
| DEC-008 | Owner-reported planning baseline: 3 treatment rooms and 5 staff; exact service scope is superseded by DEC-029 and must be massage-spa-only | Owner-reported; operational details pending | Preserve the owner's stated baseline. Confirm names, skills, shifts, room/equipment mapping, actual menu, durations and capacity before production configuration. |
| DEC-009 | Next.js + TypeScript, NestJS, PostgreSQL/Prisma are candidate stack | Proposed | Confirm only after implementation environment and deployment constraints are assessed. |
| DEC-010 | Keep `somilsharma2000/Spacentre-os` public | Owner-confirmed / Approved | Owner explicitly chose public visibility on 2026-12-18. Do not change visibility without a separate explicit owner instruction. Treat all repository content as publicly exposed; never commit credentials, secrets, customer PII, private records or production exports. |

## Open owner decisions
- Confirm exact legal/business name, location, operating hours and service area.
- Confirm service catalogue, durations, buffers, add-ons, prices and tax classification with CA.
- Confirm staff, qualifications/skills, shifts, rooms, equipment and capacity.
- Confirm deposits, cancellation, no-show, refund and late-arrival policies.
- Confirm packages, memberships, gift cards, loyalty and commission rules.
- Select payment, WhatsApp, SMS/email and voice providers.
- Confirm domain, hosting, monthly budget, expected traffic and launch target.


| DEC-011 | Product innovation is evaluated through five value lenses: time saved, tool/subscription consolidation, ease of use, business impact, and feasibility/trust | Approved principle | No feature is accepted solely because it sounds innovative; unknown ROI remains unmeasured. |
| DEC-012 | Automation is shared infrastructure embedded in domain workflows, not a separate top-level product by default | Approved | Booking, CRM, Inventory, Growth, Operations and Finance expose contextual controls; centralized engine and admin logs remain behind the scenes. |
| DEC-013 | Social Media Studio and owner-efficiency capabilities belong inside existing Growth, Command Center, CRM and Operations domains | Approved direction | No disconnected mini-apps, duplicate data stores or separate repository links. |
| DEC-014 | Integrations Hub belongs under Administration > Settings and is Super Admin-controlled | Approved | Actual credentials and provider connections are deferred to the final integration phase; no false Connected state. |


| DEC-015 | Use the existing signboard address transcription as the selected business-address source | Owner-confirmed source selection / Map unverified | Owner selected the existing transcription on 2026-12-18. An owner-sourced street-address transcription exists in prior project context. Exact street address is intentionally not repeated in this public repository; map pin, postcode and public-publication approval remain pending. This confirms which transcription to work from; it does not independently verify map pin, postal code, entrance/parking, current phone ownership or opening hours. Public location claims remain gated on map and contact verification. |
| DEC-016 | The Master Agent Execution Directive governs agent implementation work | Approved | Agent must implement and verify code, not produce documentation-only progress; all phase claims require evidence. |
| DEC-017 | Engineering team roles are required capabilities, not existing hires | Approved | No claim of staff/agents being hired or connected without evidence. |
| DEC-018 | Selected open-source tools are evaluation candidates only | Proposed | Adoption requires maintenance, licence, security, compatibility, cost and operational-owner review. |


| DEC-019 | Signboard transcription and spa contact line | Owner-confirmed selection of transcription; independent verification pending | An owner-sourced street-address transcription and phone candidates exist in prior project context. Exact street address and phone numbers are intentionally not repeated in this public repository. Verify map pin, postcode, entrance/parking, current phone ownership and opening hours before any public listing/SEO publication. |


## Owner-confirmed decisions — 2026-12-18
- Repository visibility: PUBLIC by owner choice. No visibility change is authorized by this decision. Any future change requires a separate explicit instruction.
- Business address source: use the existing signboard transcription as the working address. This does not mean the map pin or contact numbers have been independently verified. Next actions are map-pin matching, phone ownership confirmation and owner-approved opening-hours/entrance details before public local SEO or listing publication.


| DEC-020 | Preserve owner-approved BS logo and visual direction | Owner-approved 2026-12-18 | Interlocking BS monogram, flowing champagne-bronze ribbon, restrained leaf, BLACK SCISSOR serif wordmark and tracked SPA descriptor; deep black/champagne bronze/warm ivory. Do not redesign without owner instruction. Exact reference binaries were not present in audited Git tree; recover original attachment before claiming asset delivery. Exact colour values and final export pack remain pending. |
| DEC-021 | Canonical complete domain and admin-screen specifications | Approved scope consolidation | `05-business-domains/COMPLETE-DOMAIN-DECOMPOSITION.md` and `04-experience-design/ADMIN-PANEL-SCREEN-SPECIFICATION.md` are the canonical indexes. They are design specifications, not implementation evidence. |
| DEC-022 | Independent Devil's Advocate review | Approved governance requirement | Feature author cannot approve own high-risk work. Record objections and residual risks; qualified human review remains required for security, legal, tax and production release. |

| DEC-023 | Exact selected logo master is Concept B, variation B3 | Owner-confirmed 2026-12-18 | B3 is immutable and final. Use the accepted generated B3 artwork and accepted variations from the owner-shared visual set. No redesign, AI recreation or interpretation. Carefully crop only when the board is the available source; label raster crops accurately. Do not claim vector/editable master unless a real vector file exists. C3 is not selected. Existing draft SVGs remain unapproved. |
| DEC-024 | Brand Visual Board V1.0 overall direction accepted | Owner-confirmed 2026-12-18 | Direction accepted after Devil's Advocate audit. Palette HEX values, fonts/licences, contrast, print values, icon specs and application mockups remain provisional until production validation. |
| DEC-025 | All creative asset production must be tracked in the Spacentre-os repository | Owner-confirmed 2026-12-18 | Keep one source of truth. Preserve existing specifications and update manifests/status/evidence. Do not mark generated previews as production-ready or implemented. |

| DEC-026 | Concept B variation B3 and generated logo variations are final accepted creative assets | Owner-confirmed 2026-12-18 | No external original recovery blocker. Reuse accepted generated artwork from shared boards. Muse must not request a ZIP or ask owner to re-upload as the default path. Binary ingestion into repository is an implementation task; if a specific source binary is inaccessible, report exact filename. Preserve/crop carefully; label raster crops accurately. |
| DEC-027 | Generated spa photography shown in owner-shared boards is accepted | Owner-confirmed 2026-12-18 | Ingest actual binaries into repository; do not regenerate duplicates. Use as illustrative imagery, not proof of actual premises/staff/products. |
| DEC-028 | Public website owns root route; admin preview moves to /admin | Owner-confirmed project direction 2026-12-18 | Existing app/page.tsx is admin preview shell, not a public website. Build public routes and keep admin preview clearly labelled until auth/backend. |
| DEC-029 | Phase-1 business scope is massage spa only | Owner instruction 2026-12-18; supersedes conflicting earlier scope | Exclude salon, haircut, hair care, nail, makeup, general beauty and unrelated retail-service modules from Phase 1 unless the owner later explicitly expands scope. Keep reusable platform foundations only where they directly support massage-spa operations. Existing DEC-008 service-scope wording and older salon/beauty references are superseded. |
| DEC-030 | Public repository content minimization | Project guardian recommendation; owner decision not yet required for redaction | Keep the repository PUBLIC as previously approved, but remove exact street address and phone numbers from current tracked documents until publication approval and verification. This does not erase historical Git commits; history rewriting is not authorized. |
| DEC-031 | One canonical repository, not one giant master document | Clarification of DEC-003 | The repository is the single source of truth. Each subject has one canonical file; README and MUSE-START-HERE index them. Do not duplicate all content into a monolithic document or create competing external masters. |



| DEC-017 | Technology adoption follows the researched modular-monolith baseline and dependency gate | Proposed recommendation; owner/provider approval pending | Keep Next.js/React/TypeScript foundation; PostgreSQL transactional source of truth; select one ORM after booking/ledger spike; prefer PostgreSQL-backed jobs before Redis; do not add NestJS/microservices/AI framework without measured need. See TECHNOLOGY-STACK-AND-LIBRARY-DECISIONS.md. |
| DEC-018 | Critical workflow states and owner configuration must be explicit and versioned | Approved engineering principle | See CRITICAL-WORKFLOW-STATE-MACHINES.md and OWNER-DISCOVERY-AND-CONFIGURATION-REGISTER.md. Unknown business facts remain draft/unconfigured; do not seed guessed prices, hours, policies or staff data. |
