# Research Register

Research is not a blanket approval to implement. Each item must be rechecked against actual account eligibility, current terms and the target business.

| Topic | Current evidence | What it supports | Remaining verification |
|---|---|---|---|
| Spa software benchmark | Fresha official feature page: https://www.fresha.com/for-business/features | Calendar, appointments, checkout, services, resources, automated messages, waitlist, group appointments, client forms/notes | Compare Zenoti and additional spa-specific systems; region/pricing and feature availability |
| Google Business Profile API | https://support.google.com/business/answer/6333473 | APIs can manage location data, reviews/replies, posts, photos, insights; API access onboarding required | Confirm access approval, location verification, API quota and current endpoint version |
| GBP Reviews API | https://developers.google.com/my-business/content/reviews-api | Reviews API v1alpha; review/reply operations only for verified locations | Confirm GA/stability, account access and exact scopes at implementation |
| Razorpay pricing | https://razorpay.com/pricing/ | Published standard domestic gateway fee 2% + GST per successful transaction; exceptions/custom pricing exist | Merchant-specific commercial offer, payment methods, refunds, settlement and webhook details |
| GST beauty/well-being | https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf | FAQ states beauty and physical well-being services including salons etc. at 5% without ITC | Spa's exact SAC/classification and bundled/product sales must be confirmed by CA |
| Instagram publishing | Meta docs: https://developers.facebook.com/docs/instagram-platform/ | Official API exists for eligible professional account workflows | Re-verify login model, scopes, app review, publishing formats, insights and rate limits |
| WhatsApp Cloud API | Meta docs: https://developers.facebook.com/docs/whatsapp/cloud-api/ | Business messaging and webhook integration capability | Re-verify templates, opt-in, 24-hour window, pricing, quality tiers and account eligibility |
| OWASP LLM risks | https://genai.owasp.org/llm-top-10/ | Prompt injection, sensitive disclosure, excessive agency and related risks | Pin version, map controls to each AI tool and test |
| PostgreSQL range/exclusion constraints | https://www.postgresql.org/docs/current/rangetypes.html | Range types and exclusion constraints can enforce non-overlap patterns | Validate exact schema and concurrent transaction behavior |
| DPDP Act/Rules | Official Gazette and MeitY sources must be linked in compliance spec | India data protection obligations and phased commencement require careful date-aware mapping | Reconfirm exact commencement provisions, rules and current amendments with counsel |

## Research hygiene
For each new claim record: question, source, publisher, URL, accessed date, relevant excerpt/summary, confidence, scope, implementation implication, limitations and reviewer. Prefer primary sources (official docs, government gazettes, provider pricing) over blogs. Never infer API access from documentation alone.


## 2026-12-18 engineering ecosystem research addendum

Initial repository shortlist and intended evaluation are documented in `13-final-audit/ENGINEERING-ECOSYSTEM-AND-QUALITY-PLAN.md`. Current primary-source checks for selected tools:
- Ponytail: https://github.com/DietrichGebert/ponytail — AI coding-agent skill/rules emphasizing minimal changes/YAGNI; MIT licence shown by repository.
- Strix: https://github.com/usestrix/strix — agentic dynamic penetration testing with exploit validation; authorized owned/staging targets only. Repository/docs must be checked for current licence and operating requirements before adoption.
- ReviewBench: https://github.com/review-bench/ReviewBench — reproducible benchmark with human-reviewed ground-truth findings; use for reviewer calibration, not project certification.
- ComfyUI: https://github.com/Comfy-Org/ComfyUI — node-based image workflow tool; verify current repository owner, licence, model and custom-node licences before commercial use.
- Playwright: https://github.com/microsoft/playwright — browser automation/E2E testing.
- OWASP ZAP: https://github.com/zaproxy/zaproxy — web application DAST.
- OpenSSF Scorecard: https://github.com/ossf/scorecard — supply-chain security posture signals.

Accessed/rechecked 2026-12-18. This is a shortlist, not an adoption approval. Agent must recheck releases, maintenance, licence, advisories, compatibility and commercial constraints at implementation time. GitHub stars are not a quality benchmark. Add official source and exact version to the research record before pinning a dependency.


## 2026-12-18 primary-source research — measurement, consent and messaging

Primary sources reviewed for requirements (recheck versions/policies at implementation time):
- Google Analytics 4 ecommerce/event instrumentation: https://support.google.com/analytics/answer/12200568 — events need deliberate instrumentation; a successful lead/booking/payment should be emitted only at the correct verified lifecycle point.
- Google Analytics key events: https://support.google.com/analytics/answer/13128484 — business-critical interactions must be defined and marked intentionally.
- Search Console performance report: https://support.google.com/webmasters/answer/7576553 — search clicks, impressions, CTR, position, queries and pages.
- Google guidance combining GA and Search Console: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console — discovery/search performance and onsite behaviour answer different questions.
- Google Consent Mode: https://support.google.com/tagmanager/answer/10000067 — consent mode communicates choices to Google tags; it is not itself a consent banner/CMP.
- WhatsApp Business Policy: https://whatsappbusiness.com/policy/ — opt-in, respect opt-outs, and approved templates for business-initiated conversations.
- Meta Instagram messaging permissions: https://developers.facebook.com/docs/graph-api/reference/page/conversations — API access depends on account type, app permissions, Page/Instagram roles and business verification.
- Meta Instagram API changelog: https://developers.facebook.com/docs/instagram/platform/instagram-api/changelog/ — permissions and product/API paths evolve; do not hardcode old scopes.
- TRAI Advice to Senders: https://www.trai.gov.in/advice-to-senders — commercial communication headers, DLT and applicable customer preference requirements.
- Google Ads Enhanced Conversions for Leads: https://support.google.com/google-ads/answer/15713840 — connect website lead data to CRM outcomes using currently supported data manager workflows; verify current API migration and customer-data policy before implementation.

Design conclusions:
1. GA4 is not the CRM, booking ledger or payment source of truth.
2. Search Console measures organic search visibility; GA4 measures on-site interactions. Join carefully with privacy-safe attribution.
3. WhatsApp opt-in must be clear and purpose-specific; opt-out is honored.
4. Meta/WhatsApp API capability is conditional on permissions, account eligibility, templates and app review.
5. TRAI/DLT and provider rules must be reviewed before promotional SMS/voice deployment in India.
6. Consent Mode is not a CMP; build consent collection and tag control deliberately.
