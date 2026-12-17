# Verified Technical Research Addendum — 2026-12-18

## SEO and web platform
- Google Search Essentials: eligibility and best practices do not guarantee crawling, indexing or ranking. Prioritize helpful people-first content, crawlable links and accurate page information. https://developers.google.com/search/docs/essentials
- Google SEO Starter Guide: logical site organization, descriptive URLs and useful original content. https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google LocalBusiness structured data: can describe business hours and business details; only publish verified visible facts. https://developers.google.com/search/docs/appearance/structured-data/local-business
- Next.js Metadata API supports static/dynamic metadata and special files including robots and sitemap. https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Next.js sitemap convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
- Next.js robots convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots

## Backend jobs and workflows
- NestJS Schedule supports fixed-date, recurring and delayed scheduling; suitable for schedule triggers, not a substitute by itself for durable job processing. https://docs.nestjs.com/application/task-scheduling
- NestJS queues explain worker-based background processing and durable queue use; BullMQ integration requires Redis in the documented setup. https://docs.nestjs.com/techniques/queues
- NestJS durable workflows distinguish one-off queue jobs from multi-step processes that must survive restarts and wait for external events. https://docs.nestjs.com/reliability/workflows
- NestJS outbox guidance: https://docs.nestjs.com/reliability/outbox

## Competitor capability benchmark addendum
- Fresha publicly lists scheduling, appointments, resources, automated messages, waitlist, forms, client wallet, smart reminders, team permissions, shifts and commissions. https://www.fresha.com/for-business/features
- Zenoti publicly describes spa operations including staff commissions, inventory/vendor management, online booking, marketing, loyalty and multi-location operations. https://www.zenoti.com/spa-management-software
These are vendor-published capability claims, not independent product-quality tests or proof of regional feature availability.

## WhatsApp
- Meta's official platform overview covers Cloud API, templates, webhooks, authentication, pricing and business onboarding. Actual app/account eligibility, template approval and pricing must be verified for the spa account. https://developers.facebook.com/documentation/business-messaging/whatsapp/overview

## Limitations
No Black Scissor Spa address/domain/service menu or provider account was verified in this research pass. No live API credentials or sandbox were tested. No application code or deployment was inspected because this repository currently contains product documentation, not an app implementation.