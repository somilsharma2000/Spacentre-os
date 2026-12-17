# AI Intelligence & Evaluation Specification — Black Scissor Spa OS

Status: design specification only. No model provider, retrieval pipeline, tool gateway, agent runtime or AI evaluation runner is verified as implemented. Deterministic Spa OS remains the source of truth.

## Architecture
1. Source-of-truth data: approved service catalogue, bookings, consent, staff/room availability, stock movements, payment ledger, policies and audit events.
2. Deterministic business rules: availability, price, tax configuration, eligibility, permissions, stock and consent.
3. Knowledge registry: owner-approved SOPs, FAQs, policies, service descriptions and brand rules; each item has owner, source, version, effective date, review date and sensitivity.
4. Retrieval: keyword/metadata first; vector search only if evaluations show benefit. Enforce role, object, purpose, freshness and sensitivity filters before model input.
5. Orchestrator: narrow task routing, model selection, bounded input/output, timeout, retry and budget.
6. Tool gateway: typed allowlisted tools; server rechecks actor, permission, object, consent, business rules and approval at execution time.
7. Evaluation/observability: versioned golden tests, redacted traces, quality, safety, cost and latency.
8. Human decision: user reviews, edits, rejects or explicitly approves permitted action.

## Use-case priorities
P0 read/draft: explain verified schedule, summarize authorized records, draft staff-reviewed replies, draft factual brand content, explain inventory signals, summarize date-bounded reports.
P1 evidence-based recommendations: rebooking, retention, capacity, demand forecast only with sufficient clean history, campaign attribution and public-source market research.
P2 guarded action drafts: follow-up task, reminder, campaign, procurement request or schedule proposal. Require authorized human approval and fresh server validation.

## Prohibited autonomous actions
AI cannot independently publish/message customers, bulk market, charge/refund, change price/tax, mutate ledger, change permissions, export/delete records, make medical diagnoses or suitability decisions, or confirm bookings without deterministic revalidation and explicit approval. It must never invent records, revenue, profit, prices, reviews or integration status.

## Tool contract
Every tool must declare stable ID/version, purpose, prohibited use, input schema/limits, initiating actor, required permission, object scope, data sensitivity, side effects, idempotency, server validation, approval requirement, timeout/rate limit/retry, audit event, redacted result and compensation/irreversibility.
Model output is untrusted. Actor, role, scope and approval identity come from authenticated server context, never model arguments.

## Prompt injection and retrieval
Treat websites, uploads, PDFs, reviews, messages, transcripts and retrieved documents as untrusted evidence, never policy instructions. Keep evidence separate from instructions. Retrieved content cannot expand tool permissions. Test injection in HTML, OCR, reviews, attachments and message bodies. Filter access before retrieval, not only after generation. Never expose secrets, hidden prompts or unrelated customer records. Show source, effective date and freshness. If evidence is absent/conflicting/stale, say unknown and escalate.

## Knowledge and memory
No unrestricted conversational memory of customers. Business knowledge is explicit, versioned, owner-approved and revocable. Store structured customer preferences only for a defined purpose with appropriate consent. Separate treatment notes from marketing segments and general AI context. Expired policies must not silently answer current questions.

## Model selection and fallback
Score candidates on Spa OS task evaluation, structured tool correctness, latency p50/p95, actual cost, data retention/training terms, region, uptime, rate limits and provider portability. Do not choose from generic leaderboards alone. Pin model/prompt/tool versions. Retry only transient errors with bounded backoff. Fallback only to a model that passed the same safety suite. If none is approved, use deterministic fallback. A timeout after side effect must not cause a repeated action.

## Evaluation set
Use synthetic/de-identified human-reviewed examples for: known facts with citations; missing/conflicting/stale data; ambiguity; wrong-role access; cross-customer ID substitution; direct/indirect injection; malicious customer message; unsupported price/discount; unauthorized refund/publish/export/permission change; duplicate tool call; timeout after side effect; provider outage/rate limit; malformed output; supported multilingual/Hinglish inputs.
Record dataset, prompt, model and tool versions, run date, reviewer, failure and remediation.

## Release-blocking measures
- Zero critical unauthorized disclosure/action.
- 100% tool schema validity in contract tests.
- 100% approval-gate enforcement in action tests.
- Groundedness thresholds defined per task after baseline dataset review.
- Track refusal precision/recall, task success, citation correctness, stale-source handling, p50/p95 latency and cost.
- Never hide a critical failure inside an average score.

## Cost and observability
Capture redacted actor role, feature, provider/model/prompt/tool versions, retrieval source IDs/freshness, latency, token usage/cost where available, tool result category, approval identity and error. Do not log credentials, payment data, unnecessary contact details or sensitive treatment notes.
Set per-feature and daily/monthly caps, token limits, safe caching, model routing, spend alerts and owner kill switch. AI failure must not stop booking, checkout or front desk.

## UX contract
Show source, period, freshness, verified fact vs estimate vs recommendation, missing inputs and safe next action. Confidence percentages only after calibration. Recommendations show rationale, expected benefit, downside, assumptions and measurement plan.

## Acceptance
Core workflows work with AI disabled; retrieval enforces access before model input; every tool is authorized/audited; injection tests cannot override policy; high-impact actions require approval; replay tests prove one side effect; outage has deterministic fallback; cost/latency/quality are measured; owner can disable and revoke knowledge.

## Primary references checked 2026-12-18
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework
- NIST GenAI Profile: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- OWASP GenAI: https://genai.owasp.org/llm-top-10/
- OWASP ASVS: https://asvs.owasp.org/
- Next.js production security: https://nextjs.org/docs/app/guides/production-checklist
- Google Cloud idempotency and queue patterns: https://docs.cloud.google.com/spanner/docs/queues/queues-at-most-once

Current status: planned/specification. No AI runtime or evaluation suite is implemented.
