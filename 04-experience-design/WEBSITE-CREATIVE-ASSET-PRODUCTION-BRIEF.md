# Website Creative Asset Production Brief — Black Scissor Spa

**Category:** 03 — Website Creative Assets  
**Status:** Owner-approved creative direction. B3 and generated photography are accepted; binary ingestion and technical QA remain.  
**Brand source:** MASTER-BRAND-DNA-AND-AI-PROMPTS.md  
**Logo source:** accepted generated Concept B / B3 artwork and variations from the owner-shared brand boards. Crop carefully if needed and label raster crops accurately. No external recovery blocker.

## 1. Scope

Produce and approve these asset families in sequence:

1. Homepage hero backgrounds — desktop and mobile.
2. Header/announcement/section banners.
3. Service category imagery.
4. Individual service detail imagery.
5. About/brand story and gallery imagery.
6. Offers and membership banners (only after actual offers/terms are owner-confirmed).
7. Booking and customer self-service graphics.
8. Website icons, textures and backgrounds.

Do not generate all categories in one uncontrolled collage. Each family has its own asset IDs, review and approval.

## 2. First work package — homepage hero

**Objective:** Create a calm, premium, realistic spa hero background that communicates wellness and quality without pretending to show the actual Black Scissor Spa premises.

Proposed working canvases (confirm against the live website layout before export):
- Desktop: 1920 × 900 px, responsive source composition with safe crop area.
- Mobile: 1080 × 1350 px, separately composed for portrait viewport.
- Optional wide section banner: 1920 × 640 px, only if required by the final page layout.

Composition:
- One strong photographic focal point; warm natural light; tactile linens/stone/wood; subtle plant accents.
- Black, warm ivory and muted bronze atmosphere; bronze remains restrained.
- Clear negative-space area for the approved headline and CTA.
- Separate clean logo-safe area for exact B3 placement.
- No embedded logo, brand wordmark, fake signage, rendered copy, phone number, prices, badges or offers in the generated image.
- No text hallucinations or watermarks.

## 3. Factual and representation safeguards

- Generic illustrative spa imagery must not be presented as the real premises, actual treatment room, actual staff or actual equipment.
- Do not depict actual employees/clients unless real reference images and permissions are supplied.
- Do not invent service names, treatment claims, duration, prices, discounts, availability, hours, address, phone, reviews, credentials or policies.
- Offers/membership graphics remain blocked until actual offer values, validity, exclusions and terms are owner-approved.
- Booking visuals must not imply real availability or successful payment unless connected to verified system data.

## 4. Technical export requirements

For each approved asset record:
- Asset ID and human-readable filename.
- Placement and breakpoint.
- Canvas dimensions, aspect ratio and focal point.
- Source prompt/reference, generation tool/model and creation date.
- Original master file and optimized web export.
- Format: prefer AVIF/WebP for delivery with suitable fallback; preserve lossless/source master where applicable.
- Responsive crop guidance and safe zones.
- Alt text draft (factual, descriptive, not keyword-stuffed).
- Rights/provenance and owner approval state.
- QA: image artefacts, anatomy, objects, text/logos, contrast, crop, compression and visual consistency.

Do not claim editable/vector/print-ready status unless the source file actually supports it. Never upscale a small crop and describe it as original high-resolution artwork.

## 5. File naming and repository layout

Use:
- public/brand/website/hero/
- public/brand/website/banners/
- public/brand/website/services/
- public/brand/website/about-gallery/
- public/brand/website/offers-membership/
- public/brand/website/booking/
- public/brand/website/graphics/

Filename pattern:
bss-web-{family}-{subject}-{placement}-{version}.{ext}

Examples:
- bss-web-hero-spa-atmosphere-desktop-v01.webp
- bss-web-hero-spa-atmosphere-mobile-v01.webp

Keep source masters separate from optimized derivatives. Do not commit secrets, customer data or unlicensed photography.

## 6. Asset QA and approval gate

Reject if: logo is AI-recreated or distorted; generated image contains fake text/signage; anatomy/equipment is implausible; visual implies actual premises/staff without evidence; text/CTA is baked into the background; key focal area is cropped; mobile crop is merely stretched desktop; or unsupported claims/offers appear.

Minimum review:
- Brand consistency against approved visual board.
- Desktop/mobile composition and crop.
- Realism and artefact inspection at 100%.
- Accessibility of overlaid copy after layout integration.
- Image file size and responsive delivery.
- Rights/provenance and factual integrity.
- Owner approval before moving to the next asset family.

## 7. Current dependency

The accepted generated B3 artwork and variations are final creative sources. Their binary files still need repository ingestion; this is not an external recovery blocker. Muse should use accepted files from the owner-shared asset handoff and must not regenerate replacements.

## 8. First hero concept preview — generated 2026-12-18

- Asset ID: BSS-WEB-HERO-001
- Subject: illustrative premium spa treatment room, wide desktop composition.
- Visual approach: warm amber/bronze light, ivory linens, dark negative space on the left for later approved copy and exact B3 logo placement.
- Embedded logo/text: none by design.
- Business representation: illustrative concept only; not a photograph of the actual Black Scissor Spa premises.
- Status: owner accepts the generated spa photography/hero direction. The source binary is not yet committed in Git. Muse must use the existing accepted image from shared project assets, not regenerate it. Create a separately composed mobile version only if the existing approved set has no suitable portrait composition.

# OWNER CLARIFICATION — CATEGORY 03 HOMEPAGE AND ASSET SOURCE (2026-12-18)

B3 and the generated logo variations / spa photography in the owner-shared boards are accepted. Do not require external original logo recovery. Do not generate replacements. Ingest existing binaries into the repo, preserve sources and optimize derivatives.

## Public homepage structure

1. Header: B3 logo, Home, Services, About, Gallery, Contact, Book Appointment.
2. Hero: editorial serif headline, concise support copy, primary booking CTA, secondary contact CTA, accepted treatment-room / massage photography. Keep text as HTML, not baked into the image.
3. Trust strip: only verified statements; no invented therapist credentials, hygiene certifications or guarantees.
4. Massage-spa service overview only. Do not add hair care, salon, nails, makeup or unrelated beauty categories. Exact massage modalities and labels require owner-approved catalogue.
5. Featured treatments: descriptions, inclusions, duration and prices only from approved service records.
6. About / brand story.
7. Gallery: accepted generated photos, later actual premises photos clearly distinguished.
8. Offers / packages / membership: hidden until owner-approved live terms exist. Board's 30% OFF and sample membership benefits are mockup-only.
9. Genuine reviews only from permitted, approved source; no synthetic rating/count.
10. Location/contact: address is owner-selected transcription, map pin/postcode pending verification. Phone candidates 0141-2236455 and 9664332173 require ownership verification. Hours/email/domain/social remain unknown.
11. FAQ: approved policies only.
12. Footer: verified contact channels, privacy/terms, navigation and booking.

## Hero implementation

- Desktop composition target 1920×900; mobile separately art-directed around 1080×1350. Never stretch desktop for mobile.
- Dark negative space for headline and logo; photographic focal point on right; warm amber/bronze lighting and ivory linens.
- Use actual accepted B3 artwork; no generic lotus/scissors replacement.
- Keep copy and CTA in HTML; never bake fake text, phone, logo, signage, offers or badges into generated photography.
- Use Next Image with dimensions/sizes, hero priority for LCP, lazy-load below-fold images, alt text for meaningful images and empty alt for decorative imagery.
- Test 360, 390, 430, tablet, 1366 and 1920 widths; verify crop, focus, contrast and no horizontal overflow.

## Route split — current website gap

Current app/page.tsx is an admin preview shell, not a public marketing website. The public website is not implemented.
- Public website owns /, /services, /services/[slug], /about, /gallery, /contact, /book, /privacy, /terms.
- Move existing admin preview to /admin and nested admin routes. Preserve no-live-data safeguards.
- Keep one shared brand token system and shared B3 assets.
- Booking CTA must not imply live booking until availability, booking integrity, confirmation and cancellation policies work end-to-end. Until then use a clearly labelled enquiry/request flow.

## Homepage acceptance gates

- Exact accepted B3 asset used consistently; no substitute logo.
- No synthetic ratings, reviews, offer, phone, email, domain, social handle, staff claims, prices, duration or availability.
- Mobile and desktop are art-directed separately.
- Metadata, canonical, sitemap, robots, OG and local schema contain verified facts only.
- Lint, typecheck, build, visual, accessibility, keyboard, image and link checks pass before claiming implementation.
