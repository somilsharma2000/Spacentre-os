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
| DEC-008 | Owner-reported business baseline: 3 treatment rooms and 5 staff; spa, salon, skincare and beauty services | Owner-reported; operational details pending | Preserve the owner's stated baseline. Confirm names, skills, shifts, room/equipment mapping, actual menu, durations and capacity before production configuration. |
| DEC-009 | Next.js + TypeScript, NestJS, PostgreSQL/Prisma are candidate stack | Proposed | Confirm only after implementation environment and deployment constraints are assessed. |
| DEC-010 | Repository is currently public | Verified | Owner should switch to private if code/specs are commercially sensitive; never commit secrets. |

## Open owner decisions
- Confirm exact legal/business name, location, operating hours and service area.
- Confirm service catalogue, durations, buffers, add-ons, prices and tax classification with CA.
- Confirm staff, qualifications/skills, shifts, rooms, equipment and capacity.
- Confirm deposits, cancellation, no-show, refund and late-arrival policies.
- Confirm packages, memberships, gift cards, loyalty and commission rules.
- Select payment, WhatsApp, SMS/email and voice providers.
- Confirm domain, hosting, monthly budget, expected traffic and launch target.
- Confirm whether the public repository should be made private.

| DEC-011 | Product innovation is evaluated through five value lenses: time saved, tool/subscription consolidation, ease of use, business impact, and feasibility/trust | Approved principle | No feature is accepted solely because it sounds innovative; unknown ROI remains unmeasured. |
| DEC-012 | Automation is shared infrastructure embedded in domain workflows, not a separate top-level product by default | Approved | Booking, CRM, Inventory, Growth, Operations and Finance expose contextual controls; centralized engine and admin logs remain behind the scenes. |
| DEC-013 | Social Media Studio and owner-efficiency capabilities belong inside existing Growth, Command Center, CRM and Operations domains | Approved direction | No disconnected mini-apps, duplicate data stores or separate repository links. |
| DEC-014 | Integrations Hub belongs under Administration > Settings and is Super Admin-controlled | Approved | Actual credentials and provider connections are deferred to the final integration phase; no false Connected state. |


| DEC-015 | Physical business location remains unverified until owner-approved signboard/banner source is available | Open / Unverified | Do not infer Jaipur or use unconfirmed public listings. Record exact address only after extracting and owner-confirming the original business source. Until then local SEO and location-specific claims remain blocked. |
| DEC-016 | The Master Agent Execution Directive governs agent implementation work | Approved | Agent must implement and verify code, not produce documentation-only progress; all phase claims require evidence. |
| DEC-017 | Engineering team roles are required capabilities, not existing hires | Approved | No claim of staff/agents being hired or connected without evidence. |
| DEC-018 | Selected open-source tools are evaluation candidates only | Proposed | Adoption requires maintenance, licence, security, compatibility, cost and operational-owner review. |


| DEC-019 | Owner-provided signboard address for Black Scissor Spa | Owner-provided; transcription pending final owner confirmation | Image text reads: 2nd Floor, Plot No. 37, Shri Ram Colony, Opp. Sector 2, Vidhyadhar Nagar, Sikar Road, Jaipur, Rajasthan, India. Contact line reads 0141-2236455 and 9664332173. Treat as source transcription, not yet independently map-verified. The two numbers on the separate upper yellow signboard are not attributed to the spa. |
