# Website Analytics & Conversion Intelligence Specification

**Status:** Requirements and measurement plan; no website domain, GA4 property, GTM container, Search Console property or pixels are confirmed connected.
**Purpose:** Make website behaviour measurable and connect acquisition to actual enquiries, bookings and collected revenue without invasive tracking.

## 1. Questions the owner must be able to answer

- How many people visited the website and which pages did they view?
- Where did visitors come from: Google organic, Google Ads, Instagram, Facebook, WhatsApp, referrals, direct or other?
- Which search queries and landing pages bring relevant traffic?
- Which service pages, offers and creatives generate enquiry/booking intent?
- Where do visitors abandon: service detail, price/policy, enquiry form, booking availability or checkout?
- How many calls, WhatsApp clicks, forms, booking starts and confirmed bookings came from each source?
- Which campaigns produced qualified leads, attended visits, collected revenue and contribution margin?
- Which device/browser/page has performance or conversion issues?
- Are tracking tags firing accurately, duplicated or missing consent?

## 2. Measurement architecture

- Website data layer with stable event names and validated parameters.
- Google Tag Manager for controlled tag deployment where appropriate.
- GA4 for aggregated website/app interaction and funnel reporting.
- Google Search Console for Google Search impressions, clicks, CTR, average position, query and page performance.
- Google Ads conversion measurement and offline conversion feedback only with required account setup, policy review and consent/legal approval.
- Meta Pixel/Conversions API only if justified, approved and configured with data minimization and consent controls.
- First-party server-side event record for critical business events (form accepted, lead created, booking confirmed, payment captured) to reconcile client-side analytics.
- UTM and click-ID capture in CRM, with attribution metadata retained under retention policy.
- Optional privacy-friendly analytics alternative may be evaluated; do not add multiple overlapping analytics stacks without a clear requirement.

## 3. Event taxonomy

### Acquisition and page engagement
- page_view, session_start (platform-defined where applicable), view_service, view_offer, view_contact, view_location, view_policy, click_call, click_whatsapp, click_directions, click_booking.
- view_promotion, select_promotion, content_engagement where meaningful and consistently defined.
- scroll_depth only if it answers a real UX question; avoid collecting every click/key stroke.

### Lead and booking funnel
- form_start, form_validation_error, generate_lead (only after valid server acceptance), booking_start, availability_search, select_service, select_slot, add_customer_details, begin_checkout (if checkout exists), booking_confirmed (only after server commit), payment_success (only provider-confirmed), booking_cancelled, booking_rescheduled.
- Include event_id, event_timestamp, anonymous session ID where permitted, page/location, service ID, booking ID only in first-party systems; do not send names, phone numbers, email, free-text notes or other PII to GA4.
- Use transaction/booking IDs for deduplication in first-party reconciliation. Do not expose raw customer identifiers to advertising tags.

### Event quality
- Separate click intent from accepted lead and confirmed booking.
- Fire generate_lead only after server confirms the lead record was created.
- Fire booking_confirmed only after the booking transaction commits.
- Payment success comes from payment provider/webhook reconciliation, not a browser thank-you page alone.
- Prevent duplicate events on reload, back navigation, retries and webhook replay.
- Validate required parameters and currency/value semantics.
- Maintain an event dictionary with owner, purpose, trigger, schema/version, destination, consent category, retention and QA test.

## 4. Funnel and attribution model

Track: Ad/Search impression (platform) → click/session → landing page → service interest → call/form/WhatsApp → lead record → qualified lead → appointment booked → attended/completed → invoice/payment → repeat booking.

- Store first-touch and last non-direct touch separately; preserve raw UTMs and click IDs where lawful.
- Capture landing page, referrer, campaign, ad/content ID, keyword where available, device category and timestamps.
- Associate a lead to an analytics session only through a consent-aware first-party identifier; do not use fingerprinting.
- Record offline conversion events (qualified lead, attended appointment, collected sale) only through approved platform mechanisms and permitted data.
- Attribution is directional, not absolute truth: cross-device, consent denial, call-only journeys, platform modeled conversions and offline behaviour create gaps.
- Do not double-count GA4, ad platform and CRM conversions. CRM and payment ledger are source of truth for actual leads/bookings/collections.

## 5. Dashboard modules

Administration/Analytics should include:
1. Executive acquisition overview: sessions, engaged sessions, source mix, leads, confirmed bookings, attendance, collected revenue (from OS ledger) and cost where connected.
2. Website behaviour: landing pages, service-page engagement, navigation, device/browser, top exits and page performance.
3. Conversion funnel: view → enquiry intent → accepted lead → qualified → booked → attended → paid.
4. Campaign performance: source/medium/campaign, spend, qualified leads, bookings, collected revenue and cost per acquired customer when inputs exist.
5. Search performance: Search Console queries/pages, clicks, impressions, CTR and position.
6. Technical health: tracking status, tag errors, consent state, broken forms, 404s, Core Web Vitals and uptime.
7. Attribution quality: missing UTMs, unknown source, duplicate events, CRM/GA4 discrepancy and offline import status.
8. Privacy controls: tags by category, consent rate, retention and data export/delete requests.

Every card shows source, date range, timezone, last updated, definition and whether data is live, delayed, modeled or incomplete. Empty/not-connected states must not show fake metrics.

## 6. Google tools and intended use

- GA4: site/app interactions and funnels; events need deliberate instrumentation, not all business events are automatic.
- Google Tag Manager: deploy and version tags; changes require review and test environment.
- Search Console: Google organic search visibility and query/page performance; it does not show all searches or every visitor.
- Google Ads: paid campaign costs and ad conversions; offline lead outcomes may be imported through current supported Data Manager/Enhanced Conversions workflows after policy review.
- Looker Studio is optional for advanced visualization; avoid making it the source of truth or a required dependency if the OS can report natively.

## 7. Privacy, consent and security

- Consent manager and consent-mode integration must be selected based on applicable law and user region. Consent Mode is not itself a consent banner/CMP.
- Default tag behaviour and storage categories must be configured deliberately; block non-essential tags where required until consent.
- Do not send PII, appointment details, service notes, health-related data or customer free text to GA4/ad pixels.
- Respect opt-out, retention, deletion and access requests across first-party analytics and connected vendors.
- Restrict analytics property access by role; never expose raw session recordings or personal data to all staff.
- Avoid session replay on forms/checkout/customer account areas unless reviewed, consented and sensitive fields are fully masked; default off.
- Record data-processing purpose, vendor, region, subprocessor and retention in the privacy register.

## 8. Website UX diagnostics and experiments

- Identify pages with high exits or weak conversion only after sufficient data; avoid conclusions from tiny samples.
- Check Core Web Vitals (LCP, INP, CLS), mobile responsiveness, accessibility, broken links, form errors, booking friction and unclear price/policy.
- AI may propose A/B tests with hypothesis, audience, primary metric, guardrail metric, sample-size rationale, duration and rollback.
- No AI auto-publishes a website change or experiment without owner approval.
- Never claim causal lift from a simple before/after comparison without controlling for seasonality, traffic mix and other changes.

## 9. Acceptance tests

- Duplicate page load or retry does not duplicate lead/booking events.
- Invalid form does not count as a lead.
- Booking confirmation only fires after committed booking.
- Payment event only after provider confirmation/reconciliation.
- Consent denied blocks relevant tags according to configured policy.
- PII and sensitive service details are absent from analytics payloads.
- UTM parameters survive permitted navigation and are linked to CRM lead.
- Ad click IDs are retained only where lawful and necessary.
- GA4/Search Console/CRM numbers are labelled separately and discrepancies explained.
- Role-based access and data deletion/retention controls pass.
- Missing provider connection shows Not connected, not sample metrics.

## 10. Implementation sequence

1. Confirm official domain and website stack.
2. Define conversion events and event dictionary.
3. Implement first-party data layer and server-confirmed lead/booking/payment events.
4. Add consent manager and tag policy before non-essential tracking.
5. Connect GA4 and GTM in staging; use debug/preview and verify events.
6. Verify Search Console ownership and sitemap/index coverage.
7. Add campaign UTM conventions and CRM attribution fields.
8. Add Google Ads/Meta conversion integrations only after privacy, account and policy review.
9. Build OS-native analytics dashboard and discrepancy checks.
10. Establish baseline and only then define KPI targets.
