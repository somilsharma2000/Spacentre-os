# Engineering Ecosystem, Team Skills & Independent Quality Gates — Black Scissor Spa OS

**Status:** Research-backed shortlist and proposed delivery controls. No listed repository is installed, integrated or tested against this project merely by being documented.
**Critical truth (latest audit 2026-12-18):** The repository contains a small Next.js preview shell (`app/page.tsx`, `app/layout.tsx`, `app/globals.css`), package/config files and GitHub Actions CI. It is not a working admin OS. Backend/API, database schema/migrations, authentication/RBAC, real workflows and automated application tests are not evidenced. CI has passed dependency install, typecheck and production build on prior commits; that does not prove runtime, security, accessibility or production readiness. Re-fetch the repository before implementation.

## 1. What is complete vs not complete

| Area | Current evidence | Honest status |
|---|---|---|
| Brand direction | Owner-approved logo reference and palette direction | Direction approved; vector pack pending |
| Creative/UI visual specification | Brand, creative and screen specifications | Documented, not implemented |
| Product scope and workflows | Product blueprint, domain and workflow docs | Baseline documented; discovery incomplete |
| Frontend | Small Next.js preview shell; placeholder modules | Preview foundation only; not a functional OS |
| Backend | No service source, DB migrations or deployed API in inspected tree | Not built / cannot code-audit |
| Data model/API | Specification document exists | Proposed; schema/contract validation pending |
| Booking integrity | Specification exists | Not proven in running code |
| AI Copilot | Charter exists | Not implemented or evaluated |
| Integrations | Strategy exists; no provider proof | Not connected |
| Security | Baseline/audit docs exist | No technical scan or penetration-test evidence |
| QA/CI | GitHub Actions install/typecheck/build workflow and documented test matrix | CI build checks exist; no unit/integration/E2E/security/accessibility test suite evidenced |
| Deployment/operations | DevOps specification exists | No running service, monitoring, backup/restore evidence |
| Business discovery | Owner facts limited; details outstanding | Incomplete |

Do not describe the frontend or backend as "done" or production-ready. A design mockup is not an implementation. A generated dashboard screenshot is not a working admin panel.

## 2. Recommended delivery team and required skills

Small, senior, cross-functional team; combine roles only when the person has demonstrated experience in both areas.

| Role | Required skills | What they own |
|---|---|---|
| Product/Business Analyst | Spa operations discovery, workflows, acceptance criteria, process mapping | Convert owner/staff reality into requirements |
| Product Designer (UX/UI) | Figma, responsive systems, design tokens, usability, accessibility | Website, admin, mobile booking prototypes |
| Brand/Creative Designer | Identity systems, typography, print/digital production, art direction | Vector logo, templates, campaigns |
| Senior Frontend Engineer | TypeScript, React/Next or chosen framework, component architecture, forms, performance, a11y | Website and admin UI |
| Backend Engineer | API design, relational data, transactions, auth/RBAC, queues, webhooks | Business logic and integrations |
| QA Automation Engineer | Playwright, API tests, test data, regression, CI | Repeatable acceptance and release evidence |
| AppSec Engineer / Pentester | OWASP ASVS, threat modelling, SAST/DAST, auth/session testing, cloud security | Independent security gates |
| DevOps / Platform Engineer | CI/CD, environments, secrets, backups, observability, incident response | Safe deployment and recovery |
| AI Engineer (later, not first hire) | RAG, tool permissions, evals, prompt injection defence, structured outputs | Bounded Copilot and content workflows |
| Spa Operations SME | Front desk, therapist workflow, inventory, service policies | Reality check and staff acceptance |

For a small initial delivery, minimum practical coverage is: senior full-stack engineer, product/UI designer, QA engineer (part-time initially), and owner/staff discovery. Security review must be independent before production handling of customer and payment data. Do not hire a large team before scope and architecture are settled.

## 3. Open-source repository shortlist and intended use

These are tools/frameworks to evaluate, not blindly install. Check current maintenance, license, version, security posture, runtime cost and fit before adoption.

### A. AI coding discipline and scope control
- [Ponytail](https://github.com/DietrichGebert/ponytail) — agent skills/rules encouraging minimal, non-overengineered changes (YAGNI). Use as a coding-agent guardrail after reviewing the skill files; not a replacement for architecture review or tests.
- [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) or the chosen provider's SDK — only if a real agent workflow is justified; do not introduce agent frameworks into deterministic CRUD paths.
- [SWE-bench](https://github.com/SWE-bench/SWE-bench) — benchmark context for agent software-engineering task capability; not a project-specific quality certificate.
- [ReviewBench](https://github.com/review-bench/ReviewBench) — evaluate AI code review quality against human-reviewed findings; use to calibrate reviewer prompts/tools, not as sole approval.

### B. Frontend architecture, components and design quality
- [Storybook](https://github.com/storybookjs/storybook) — isolated component development, documentation, interaction and visual test workflows.
- [shadcn/ui](https://github.com/shadcn-ui/ui) — inspect reusable accessible component patterns; adapt tokens and own the design system instead of copying default styling.
- [Radix Primitives](https://github.com/radix-ui/primitives) — accessible low-level UI primitives for dialogs, menus, popovers and controls.
- [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) — utility styling if the selected frontend stack uses it; enforce design tokens and avoid arbitrary one-off classes.
- [TanStack Table](https://github.com/TanStack/table) — complex booking, inventory and finance tables where justified.
- [React Hook Form](https://github.com/react-hook-form/react-hook-form) and [Zod](https://github.com/colinhacks/zod) — validated forms and shared input schemas where compatible with chosen stack.

### C. Frontend tests, accessibility and visual regression
- [Playwright](https://github.com/microsoft/playwright) — end-to-end workflows across Chromium, Firefox and WebKit; test booking, rescheduling, checkout and role permissions.
- [axe-core](https://github.com/dequelabs/axe-core) — automated accessibility checks; combine with keyboard and screen-reader manual tests.
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) — performance/accessibility/SEO budgets in CI; set realistic route-specific budgets.
- [Storybook](https://github.com/storybookjs/storybook) plus visual testing (Chromatic or an owned screenshot-diff setup) — detect unintended UI drift. Review baselines; never auto-accept all visual changes.
- [Vitest](https://github.com/vitest-dev/vitest) — unit/component tests in a compatible TypeScript frontend.

### D. Backend, API and data quality
- [Prisma](https://github.com/prisma/prisma) — only if the chosen backend/database stack uses Prisma; schema/migrations and generated client need review.
- [OpenAPI Generator](https://github.com/OpenAPITools/openapi-generator) — generate typed clients/contracts from a reviewed OpenAPI spec; generated output is not a substitute for contract design.
- [Testcontainers](https://github.com/testcontainers/testcontainers-node) — integration tests against real disposable dependencies when applicable.
- [k6](https://github.com/grafana/k6) — load testing booking/search/checkout and rate limits with realistic scenarios.
- [Temporal](https://github.com/temporalio/temporal) — evaluate only if durable long-running workflows become complex enough; may be excessive for an initial small spa OS.

### E. Security, code quality and supply chain
- [Strix](https://github.com/usestrix/strix) — agentic dynamic penetration testing and exploit validation. Run only against owned, authorized staging/local targets; findings require human validation and remediation.
- [OWASP ZAP](https://github.com/zaproxy/zaproxy) — DAST baseline and authenticated scanning on staging; tune scope to avoid destructive tests.
- [Opengrep](https://github.com/opengrep/opengrep) or [Semgrep](https://github.com/semgrep/semgrep) — SAST and custom rules for insecure patterns. Community static analysis has coverage limits; combine with other tests.
- [Gitleaks](https://github.com/gitleaks/gitleaks) — prevent secrets entering Git history.
- [Trivy](https://github.com/aquasecurity/trivy) — scan dependencies, container images, IaC and filesystem.
- [OSV-Scanner](https://github.com/google/osv-scanner) — dependency vulnerability scanning against OSV data.
- [Scorecard](https://github.com/ossf/scorecard) — assess repository supply-chain security practices; not a certification.
- [Renovate](https://github.com/renovatebot/renovate) — dependency update PRs with controlled grouping and CI validation.
- [Zizmor](https://github.com/zizmorcore/zizmor) — static analysis of GitHub Actions workflows.
- [OWASP ASVS](https://github.com/OWASP/ASVS) — security verification requirements to map to application controls; not a scanner.

### F. AI-generated image and campaign production
- [ComfyUI](https://github.com/Comfy-Org/ComfyUI) — reusable node-based image/video generation workflows; useful for repeatable art direction, inpainting and batch variants. Check model and node licences individually; ComfyUI itself is GPL-3.0.
- [InvokeAI](https://github.com/invoke-ai/InvokeAI) — creative canvas, image generation/editing and workflow management; evaluate its current licensing and supported models.
- [n8n](https://github.com/n8n-io/n8n) — automate approved campaign workflows (brief → copy → draft → human approval → export/schedule); check its Sustainable Use License/terms before commercial embedding.
- [Postmill](https://github.com/postmill-ai/postmill-app) — potential self-hosted social publishing/creative-suite candidate; verify platform APIs, channel support, license, maturity and security before use.
- [Agentic Campaign Studio](https://github.com/Shailjasharma28/agentic-campaign-studio) — reference implementation for multi-agent campaign drafting/evaluation/human approval; inspect code quality and license before reuse.

### G. Product analytics and observability
- [OpenTelemetry](https://github.com/open-telemetry/opentelemetry-collector) — traces/metrics/logs instrumentation.
- [Sentry](https://github.com/getsentry/sentry) — application error monitoring; evaluate hosted vs self-hosted operational burden.
- [PostHog](https://github.com/PostHog/posthog) — product analytics/feature flags/session replay; configure consent, masking and privacy carefully. Do not record sensitive payment/customer fields.
- [Grafana](https://github.com/grafana/grafana) — operational dashboards where metrics/alerts are genuinely needed.

## 4. Recommended quality pipeline

For every pull request:
1. Formatting, lint and type-check.
2. Unit tests and schema validation.
3. Secret scan (Gitleaks).
4. Dependency and licence review (OSV-Scanner/Trivy; automated alerts).
5. SAST (Opengrep/Semgrep).
6. Component tests and accessibility checks (Storybook/axe).
7. Playwright critical-path tests.
8. Visual regression review for key screens.
9. Build and preview deployment.
10. Human code review and evidence-backed acceptance.

Before production:
- Authenticated staging DAST (ZAP).
- Independent targeted penetration test (Strix plus qualified human reviewer).
- Threat model and OWASP ASVS control mapping.
- Backup restore drill, rollback rehearsal and incident runbook.
- Load test and booking concurrency/race tests.
- Privacy/consent/retention review.
- Owner/staff UAT and signed release checklist.

Never allow an AI security agent to attack third-party systems or production data without explicit authorization and a controlled test plan. Do not treat a clean scan as proof of security.

## 5. Benchmark and acceptance framework

Set project-specific thresholds only after baseline measurement. Proposed gates:
- Critical user journeys: 100% pass in release suite.
- Booking integrity: no double-booking under concurrent requests; transactional tests prove this.
- Role permissions: negative tests prove staff cannot access owner-only finance/settings/customer data.
- Accessibility: no unresolved critical/serious automated violations in core flows; manual keyboard/screen-reader review completed.
- Performance: define route-specific Core Web Vitals budgets from field data; do not claim passing without measurements.
- Security: zero unresolved critical/high exploitable findings at release; risk-acceptance must be documented by owner/security lead.
- Reliability: tested backup restore, rollback and incident response.
- AI: eval suite for factuality, permission boundaries, prompt injection, tool-call authorization, hallucination and safe refusal; AI output never auto-publishes or executes sensitive actions without approval.

## 6. What not to do

- Do not install every repository. Each tool adds maintenance, permissions, dependencies and noise.
- Do not let an AI agent merge its own code or suppress failing tests.
- Do not confuse generated UI with functional workflows.
- Do not use security scanners as a substitute for threat modelling or human penetration testing.
- Do not use ComfyUI custom nodes/models without licence and supply-chain review.
- Do not publish AI-generated claims, fake reviews, fabricated premises or invented offers.
- Do not start AI Copilot before core business rules, source data, permissions and audit logs exist.

## 7. Proposed lean initial toolchain

Subject to stack selection:
- Code quality: formatter + linter + TypeScript strict mode.
- UI: Storybook + design tokens + accessible component primitives.
- Tests: Vitest + Playwright + axe-core.
- Security: Gitleaks + OSV-Scanner/Trivy + Opengrep; ZAP and Strix on authorized staging.
- CI: GitHub Actions with protected branches and required checks.
- Observability: structured logs + OpenTelemetry; add Sentry/Grafana only where operationally justified.
- Creative: master Brand DNA prompt + approved references; optionally ComfyUI/InvokeAI for repeatable workflows; human approval before publishing.

## 8. Open technical decisions

- Final frontend/backend stack and hosting are not yet frozen by executable code.
- Database engine, transaction strategy, queue/scheduler and object storage must be selected and tested.
- Authentication provider, RBAC model, session lifecycle and MFA for Super Admin need implementation decisions.
- Payment provider and PCI scope must be minimized; do not store card data.
- Messaging/WhatsApp/SMS provider, consent and template approvals are open.
- AI model/provider, privacy terms, data retention, evaluation and budget are open.
- GitHub repository visibility and branch protection should be reviewed; never commit secrets or real customer data.


## Owner decisions and project-specific guardrails — 2026-12-18
- Repository visibility is PUBLIC by explicit owner choice. Never change visibility without separate explicit owner instruction. No secrets, credentials, customer PII or production exports in Git.
- The existing signboard address transcription is the selected working source; map pin, postal code, phone ownership, opening hours and entrance/parking remain unverified.
- All listed frameworks and tools remain evaluation candidates unless the decision register explicitly approves adoption. Do not install the entire shortlist. Select only after stack, workload, security, licence, maintenance and operational ownership review.
- Proposed benchmarks are targets, not achieved measurements. Every reported result must include method, environment, workload, date, version, result and reviewer.
