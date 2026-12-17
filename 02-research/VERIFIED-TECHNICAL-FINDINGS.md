# Verified Technical Findings

**Research snapshot:** 18 December 2026  
**Rule:** A documentation page proves a documented capability, not that this project has API access, credentials, approval or a production-ready integration.

## 1. Google Business Profile
**Verified from current Google developer documentation**
- Business Profile APIs are not open to every developer. An applicant needs a valid Google account, legitimate business reason, Google Cloud project and business website; API access must be requested.
- The API family is split across endpoints for posts, reviews, accounts, notifications, verification, business information and performance.
- Google documentation describes posts such as event, call-to-action and offer posts. Product posts are not supported by the cited posts API page.
- Reviews API supports listing and replying; review/reply methods require verified locations. The reviewed documentation identifies the Reviews API as v1alpha—treat as preview/alpha until rechecked.

**Engineering decision:** Build a GBP adapter with capability discovery. Do not promise review replies or post publishing until project access, location verification, scopes and endpoint status are proven.

Sources:
- https://developers.google.com/my-business/content/overview
- https://developers.google.com/my-business/content/faq
- https://developers.google.com/my-business/content/posts-data
- https://developers.google.com/my-business/content/reviews-api

## 2. YouTube Data API
**Verified from current quota documentation**
- Default quota allocation described by Google: 100 `search.list` calls/day, 100 `videos.insert` calls/day, and 10,000 units/day combined for other endpoints. Quotas can change and project console is authoritative.
- Invalid requests can still consume quota.

**Engineering decision:** Add per-project quota telemetry, upload queue, resumable upload/retry policy and a capability/limit panel. Do not use generic retry loops that burn quota.

Source: https://developers.google.com/youtube/data/determine_quota_cost (page updated 2026-12-03 UTC)

## 3. PostgreSQL booking integrity
**Verified from PostgreSQL documentation**
- Range types model intervals.
- Exclusion constraints can prevent overlapping ranges.
- A GiST exclusion constraint combining resource identity and time range can prevent double allocation for a resource (e.g. room or staff member), subject to correct schema/operator design.

**Engineering decision:** Prefer database-enforced overlap protection, not only application-side availability checks. Test the final schema under concurrent transactions and include buffers in the reserved interval.

Sources:
- https://www.postgresql.org/docs/current/rangetypes.html
- https://www.postgresql.org/docs/current/ddl-constraints.html

## 4. AI agent safety
**Verified from OWASP GenAI**
- Prompt injection, insecure output handling, sensitive information disclosure, insecure plugin design, excessive agency and overreliance are recognized LLM application risks.
- OWASP's 2025 Excessive Agency entry specifically connects excessive functionality, permissions and autonomy with harmful actions.

**Engineering decision:** AI never receives broad database credentials. Every tool has a narrow schema, permission check, approval policy, rate/cost limit, audit record and independent result verification.

Sources:
- https://owasp.org/projects/top-10-for-large-language-model-applications
- https://genai.owasp.org/llmrisk/llm062025-excessive-agency/

## 5. Razorpay pricing
The current public pricing page lists a standard domestic platform fee of 2% + GST per successful transaction, with special methods, custom pricing and product-specific charges possible. A public list price is not the spa's signed merchant offer.

**Engineering decision:** Provider-neutral payment adapter. Model gateway fee, GST on gateway fee, settlement amount, refund adjustment and actual settlement separately. Obtain merchant-specific written pricing before go-live.

Sources:
- https://razorpay.com/pricing/
- https://razorpay.com/blog/?p=28576

## 6. GST — classification caution
The GST Council/PIB FAQ states beauty and physical well-being services, including listed categories such as salons, at 5% without ITC. This does not settle the classification of every spa treatment, bundled service, retail product or mixed supply.

**Engineering decision:** Tax codes and effective-dated rates are configurable by service/product. CA must approve classification and invoice behavior before production.

Source:
- https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf

## 7. DPDP Rules commencement
The Digital Personal Data Protection Rules, 2025 Gazette text states:
- Rules 1, 2 and 17–21 commence on Gazette publication.
- Rule 4 commences one year after publication.
- Rules 3, 5–16, 22 and 23 commence eighteen months after publication.

The publication date shown in the Gazette is November 2025; the exact provision-level schedule and any subsequent notifications must be checked by counsel before relying on a date-specific compliance statement. The Act also has a phased commencement notification that must be read alongside the Rules.

**Engineering decision:** Build privacy controls now (notice, consent, access/correction/erasure workflow, retention, processor inventory, breach response), but do not label the system legally compliant without counsel review.

Source:
- https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf

## 8. Still not verified
- Meta Instagram/Facebook app permissions, current API version, account eligibility and app review for this specific business.
- WhatsApp account eligibility, current template rules, service window, current pricing and number migration.
- Current API access and rate limits for every target platform.
- Black Scissor Spa's exact legal entity, location, services, price list and current public-facing policies.
- Merchant-specific gateway pricing and GST classification.
- Hosting provider cost under actual traffic/media/AI volume.

These are tracked as blockers, not silently assumed.
