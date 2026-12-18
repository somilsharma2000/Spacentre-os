# Public Website, Booking Experience & Two-Way Spa OS Integration Specification

**Brand:** Black Scissor Spa  
**Status:** Product/UX/technical specification; no public production website or live integrations are claimed.  
**Canonical visual direction:** approved BS monogram; deep black, champagne bronze and warm ivory.  
**Truth rule:** public facts, offers, prices, reviews, hours, team credentials and treatment claims must be owner-approved and evidence-backed.

## 1. Website objectives and primary journeys
Primary outcomes: discover services, build trust, answer questions, convert enquiries/bookings, make rescheduling/support easy and encourage consent-based return visits.

Journeys:
- Search/social/Maps → relevant service page → trust/FAQ → booking CTA → availability → booking → confirmation.
- Google review/referral → service detail → contact/call/WhatsApp or booking.
- Existing customer → manage booking → view policy → request support/rebook.
- Enquiry form/call → CRM lead → staff response → booking conversion.
- Website CMS content update → owner approval → publish → sitemap/cache update → analytics measurement.

## 2. Sitemap and page-by-page content

### Home
- Premium hero with approved logo, concise positioning, authentic licensed spa imagery and one primary Book Appointment CTA.
- Service category navigation; selected signature services only after owner confirms catalogue.
- What to expect / service journey; hygiene and professionalism only if verified.
- Why choose Black Scissor Spa: substantiated proof points, not generic unsupported superlatives.
- Approved offers only with terms, expiry and availability.
- Genuine review excerpts through approved source and permissions/platform terms.
- Location/contact/hours only after verification; map link, directions and call CTA.
- FAQs, social links and footer policies.

### About / Brand story
- Brand story, philosophy, experience standards and facilities. No invented founding date, awards, credentials or claims.
- Team section only with owner-approved biographies/photos and consent.

### Services index
- Real categories and filters; plain-language service descriptions; duration/price only when approved; suitability disclaimer where appropriate.
- Each service links to a unique detail page; no duplicate thin pages.

### Service detail page template
- Service name/category, accurate description, what is included, duration, approved price or “contact for details”, preparation/aftercare approved by qualified staff, limitations/FAQ, genuine related imagery, booking CTA.
- Availability checked by backend; never imply a slot until a hold/booking is confirmed.

### Offers / Packages / Memberships
- Publish only active owner-approved offer terms, price, inclusions, exclusions, validity, redemption rules, cancellation/refund rules and stock/capacity limits.
- Expire automatically; archive and redirect where needed.

### Gallery
- Real premises, rooms, equipment and treatment imagery with usage permission and consent. No fabricated before/after or AI imagery presented as actual premises/staff/results.

### Reviews / Testimonials
- Display genuine review source, author attribution as allowed, date/context and source link; respect platform API/display terms.
- Do not scrape Google Maps HTML, fabricate reviews, selectively suppress negative reviews or gate requests.
- If API access is unavailable, link to the official Google review profile or use a compliant approved embed/provider; do not claim live sync.

### FAQs
- Booking, arrival, payment, cancellations, late arrival, packages, hygiene and service questions only from owner-approved policy.
- FAQ schema only for visible accurate content and only when eligible under current search guidelines.

### Contact & Location
- Address currently only an owner-selected signboard transcription; map pin/postcode/phone ownership/hours are unverified. Do not publish as verified.
- Show verified phone, contact form, approved WhatsApp CTA, directions/map, parking/entrance and operating hours only after confirmation.

### Booking
- Choose service → add-ons if allowed → date/time → eligible staff preference optional → contact → policy/consent → slot hold → confirmation.
- Show price/deposit/cancellation terms only from active configuration.
- Customer can view/reschedule/cancel only through secure ownership verification and policy checks.
- Never expose other customers' availability identity or appointment details.

### Customer account / manage booking
- Magic-link/OTP or secure account authentication after provider/security decision.
- Upcoming/past appointments, booking changes, package balance, receipts, consent preferences and support requests, each with strict object authorization.

### Policies and trust
- Privacy notice, cookie/analytics preferences, terms, cancellation/refund, accessibility and contact escalation. Owner/legal review required.

## 3. Visual design and content direction
- Premium editorial layout: generous whitespace, restrained bronze accent, black/ivory contrast, calm photography, legible sans UI and refined serif display headings.
- Avoid over-decoration, glitter/metallic gradients, generic spa stock, dense paragraphs, autoplay audio, intrusive popups and fake urgency.
- Mobile-first; sticky but non-obstructive booking CTA; accessible nav and forms.
- Real imagery prioritized. AI-generated mood visuals may be used only as conceptual art and must not imply actual spa premises, people or treatment outcomes.
- Each image has source/licence/consent, alt text, crop focal point, responsive variants and compression.

## 4. CMS and publishing workflow
- Content models: Page, ServicePage, FAQ, Offer, GalleryAsset, ReviewReference, LocationContact, PolicyPage, SEOFields, Redirect.
- Lifecycle: draft → factual check → brand/legal review → owner approval → scheduled/published → monitor → revise/archive.
- Version history, preview, scheduled publishing, rollback and audit events.
- Public website must never directly mutate business-critical service price, booking policy, tax, payment or inventory records; it reads approved published views from OS domain services.
- Website-originated enquiry/booking commands go through authenticated, rate-limited OS APIs.

## 5. SEO and GEO specification
- Technical: server-rendered/indexable content; unique titles/descriptions; canonical URLs; XML sitemap; robots rules; HTTPS; 301 redirects; clean status codes; image sizing/alt; internal linking; no orphan pages; Core Web Vitals; mobile usability.
- On-page: one clear intent per page; descriptive headings; useful service details; local intent only where genuine; original helpful content; clear author/business entity and contact provenance.
- Local SEO: owner-verified Name/Address/Phone consistency, Google Business Profile category/services/hours/photos/booking link, map pin and local citations. No unverified local address claims.
- Structured data: choose only valid schema types supported by actual visible content; validate syntax and eligibility; structured data does not guarantee rich results.
- GEO/AI discovery: consistent entity identity, concise factual service descriptions, clear FAQs, transparent policies, crawlable pages, reputable citations/mentions and fresh source-backed content. No guaranteed AI answer placement or ranking.
- Search Console: verified property, sitemap submission, index coverage, canonical and manual-action monitoring.
- Analytics: consent-aware measurement of CTA, booking funnel, form submit, call click, direction click and conversion; avoid raw PII in events.

## 6. Website ↔ OS two-way sync contract
Website and OS are two interfaces over one authoritative business backend; do not create a separate website database for bookings/customers/services.

| Data / action | Source of truth | Website behavior | OS behavior |
|---|---|---|---|
| Published services, inclusions, price display, duration | Approved Catalogue/PriceVersion | Read-only published view | Owner/authorized editor changes and approves |
| Availability | Booking/resource engine | Query availability; request hold | Revalidate and atomically reserve |
| Booking create/change/cancel | Booking domain | Submit command, show server result | Same record visible immediately; apply policy/state machine |
| Customer identity/consent | CRM/Consent service | Collect minimum fields and explicit purpose/channel consent | Deduplicate, retain evidence, enforce consent |
| Enquiries/forms | CRM/Lead domain | Submit lead with source/UTM | Reception inbox/assignment/SLA |
| Packages/membership balance | Entitlement ledger | Customer sees own balance | POS/reception redemption updates authoritative ledger |
| Payment status/receipt | Payment/finance domain | Redirect/status poll/webhook-safe confirmation | Same transaction/ledger status; reconciliation handles unknown |
| Offers | Approved Offer record | Render active published offer | Owner edits/approves/expiry |
| FAQs/policies | Approved CMS/policy version | Display current published version | Owner edits/version-controls |
| Reviews | Google/provider as source, plus OS response workflow | Compliant sourced display/link | Monitor/reply draft/response status if permitted |
| Customer preference/opt-out | Consent service | Customer can update own preferences | Immediate suppression across outbound channels |
| Analytics | Consent-aware analytics pipeline | Emits minimized events | Growth/BI reports attribution without PII leakage |

### Sync technical rules
- API-first: website and admin call the same versioned backend domain services.
- Commands return canonical record ID, state, version and safe display projection.
- Use transactional outbox for outbound events; webhook inbox with signature validation and idempotency for inbound.
- Use version/ETag or optimistic concurrency for updates; conflicts return current version and a safe resolution path.
- Define field-level ownership; never allow two systems to silently overwrite the same field.
- Retry transient failures with exponential backoff/jitter; dead-letter poison events; replay safely.
- Deletion/opt-out propagation is prioritized; respect retention/legal holds.
- Reconcile provider state periodically; expose last successful sync, lag, errors and manual retry.
- Do not sync raw treatment notes, private owner assistant data, payment credentials or unnecessary PII to marketing platforms.
- If integration unavailable, core OS remains source of truth; website shows a safe error/manual contact route.

## 7. Accessibility, performance and conversion acceptance
- WCAG 2.2 AA target; keyboard, focus, labels, errors, contrast, screen reader and reduced motion.
- Mobile-first real-device checks; no horizontal overflow; touch-friendly booking controls.
- Measure LCP/INP/CLS using field data after launch; do not claim targets met from Lighthouse alone.
- Test booking funnel abandonment, form errors, slot race, payment unknown state and mobile CTA.
- No tracking before required consent; no personal data in URLs or analytics payloads.

## 8. Release blockers
Owner verification of service facts/prices/policies, contact/address/hours, domain/GBP ownership, photography rights, privacy/cookie/legal text, payment/messaging providers and live booking UAT. Public launch is blocked until relevant facts are verified.
