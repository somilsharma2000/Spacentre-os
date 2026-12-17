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
