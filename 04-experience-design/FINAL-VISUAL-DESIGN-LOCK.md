# BLACK SCISSOR SPA — FINAL VISUAL DESIGN LOCK

**Authority:** Owner-confirmed Concept B / B3 and generated brand direction, 2026-12-18.  
**Status:** Creative direction locked. Implementation and binary asset ingestion remain separate work items.  
**Supersedes:** Any previous C3/Concept C references, logo recovery blocker, alternative palette, font direction or ad-hoc UI styling.

## 1. Brand identity — immutable

### Approved mark
- Selected: **Concept B, variation B3**.
- Visual composition: interlocking serif B/S monogram; flowing champagne-bronze ribbon crossing/embracing the monogram; restrained small botanical leaf detail; BLACK SCISSOR serif wordmark; spaced SPA descriptor with fine horizontal rules in the approved lockup.
- The B3 mark must be used as supplied from the owner-accepted generated artwork. Do not redraw, vector-trace into a reinterpretation, regenerate, simplify, replace, rotate, stretch, recolour arbitrarily or alter the ribbon/leaf/letter geometry.
- The word “Scissor” is the brand name. Do not add scissors clip-art or a generic salon icon to the logo.
- Approved generated logo variations are permitted for their intended background (dark, ivory/light, bronze and monochrome) only when that exact variation is present in the accepted board/source.
- If only a composite board is accessible, crop the approved B3 panel cleanly and record crop coordinates. Label it raster. Never claim a crop is a vector master.
- Existing draft SVGs in `public/brand/drafts/` are not approved B3 artwork. Do not publish them.

### Brand personality
Quiet luxury · restorative · warm · refined · modern Indian wellness · trustworthy · personal.
The site must feel like a premium spa, not a salon discount catalogue, hotel booking portal or generic wellness template.

### Approved tagline in visual references
“BEAUTY · WELLNESS · RELAXATION” appears in generated boards. Treat as a visual-board tagline candidate; use in public copy only after owner content approval. Do not invent clinical, therapeutic or guaranteed outcome claims.

## 2. Canonical colour tokens

The clearest owner-approved B3 board lists the following exact values. Use these as the canonical digital palette:

| Token | HEX | Role |
|---|---|---|
| Onyx Black | #0B0B0B | Primary brand, dark surfaces, premium sections |
| Champagne Bronze | #B8995B | Accent, B3 mark, icons, fine rules, selected CTA |
| Warm Beige | #E9D8C6 | Supporting surface, cards, calm section backgrounds |
| Ivory | #F9F6F2 | Main light background, readable content surfaces |
| Deep Mocha | #3A2A1F | Optional secondary dark tone |
| Sage Olive | #7A8F6A | Optional restrained botanical accent |
| Rose Beige | #D8B4A6 | Optional treatment accent only |
| Soft Gray | #D9D9D9 | UI neutral only |

**Canonical bronze is #B8995B.** Some earlier draft references contain #B9895B; that is superseded. Do not create a second bronze token.

### Usage ratio
Aim for 60% dark/onyx, 30% ivory/beige and 10% bronze across the overall brand composition. This is a visual balancing guide, not a rigid per-screen formula. The public website may use larger ivory content sections for readability. Bronze is an accent, never the dominant fill.

### Colour/accessibility rules
- Do not use bronze for small body text on ivory unless measured contrast passes.
- Bronze is suitable for borders, icons, decorative rules and larger emphasis; pair with Onyx for text when contrast is insufficient.
- Never use bronze-on-beige for essential small text.
- Check WCAG 2.2 AA contrast for every text/background pair.
- Do not add bright green, purple, electric blue or gradients unrelated to the palette.

## 3. Typography — locked roles

| Family | Role | Rules |
|---|---|---|
| Playfair Display | Brand/marketing headings and display titles | Elegant serif, restrained weights, avoid long paragraphs |
| Montserrat | Public-site subheadings, labels, buttons and marketing UI | Clean geometric sans |
| Inter | Admin OS, dense UI, forms, tables, operational content | Legible and neutral |

- Do not use DM Sans as the primary brand font.
- Do not apply Playfair Display to dense admin tables or small labels.
- Use a sensible system fallback until licensed/self-hosted font files are installed.
- Check font licence, language glyphs, loading strategy and CLS. Do not make the build depend on a fragile external CSS font import.
- Suggested web scale: H1 desktop 48–56px, mobile 36–42px; H2 36–40px desktop / 28–32px mobile; H3 24–28px; body 16–18px; supporting text 14–16px; labels 12–14px.

## 4. Photography direction — accepted source set

Use the owner-generated photos already shared. Do not call image generation for these assets and do not ask the owner for a general ZIP.

Accepted image subjects:
1. Spa reception / interior: dark stone, vertical wood slats, warm bronze lighting, plants and flowers.
2. Treatment room: massage bed, ivory linen, rolled towels, amber lighting, spa tray and subtle botanical details.
3. Facial / skincare: close-up treatment, white headband, calm natural light, therapist hands.
4. Body massage / wellness: client receiving a massage, warm ambience, realistic hands and equipment.
5. Spa products / details: amber bottles, towels, flower, leaves, jars and soft light.

The standalone generated hero source is identified in the conversation asset library as:
`a_luxurious_spa_treatment_room_interior_moody_war.png`
It is a wide, dark-left / treatment-bed-right composition. Use this exact existing image as the desktop hero source when its binary is ingested. Do not generate a replacement.

### Representation safeguards
- These generated scenes are illustrative creative assets, not evidence of the real premises, real staff, real equipment or products actually stocked.
- Do not show generated reception signage as proof of the actual shop signage.
- Do not make the generated model/therapist appear to be a named real employee or customer.
- Do not imply medical/clinical outcomes or before/after results.

## 5. Website art direction

### Overall feel
Editorial luxury, spacious composition, warm light, subtle tactile texture, precise typography, confident whitespace. Keep the visual hierarchy calm. No clutter, excessive borders, glowing gold, loud gradients or dense text over photographs.

### Header
- Desktop: B3 lockup left; Home, Services, About, Gallery, Contact center/right; one clear Book Appointment CTA.
- Mobile: exact B3 compact/stacked approved variation if present; accessible menu; booking CTA remains visible without covering the logo.
- Header backgrounds may be Onyx or Ivory based on the selected hero treatment; ensure logo variant is correct.
- No text-only “BS” or CSS-created monogram as a replacement for the approved artwork.

### Hero
- Desktop: wide image around 1920×900 source; dark negative space on left, warm spa treatment-room focal point on right.
- Place HTML headline and body copy in the left safe area; logo in its own safe zone; CTA beneath copy.
- Mobile: use a separately art-directed portrait crop/source around 1080×1350. Do not stretch the desktop image or place text across the face/treatment focal point.
- Keep text and CTA as accessible HTML, never baked into the image.
- Hero CTA can say “Request an Appointment” until booking availability and confirmation are truly live. Do not imply a confirmed booking when only an enquiry form exists.

### Page section rhythm
- Alternate Onyx hero/dark feature bands with Ivory/Warm Beige content sections.
- Use generous vertical spacing and max-width content containers.
- Service cards: restrained photography, clear service title, short approved copy, no fake price/duration/rating.
- Use bronze hairline separators and small line icons sparingly.
- Buttons: one clear primary action; secondary action outlined or text-based. Avoid multiple competing gold buttons.
- Cards: soft corners (8–14px), subtle borders, very restrained shadow.
- Motion: subtle fades/short transitions only; respect reduced motion.

### Iconography
- Thin, consistent stroke, rounded corners, bronze/onyx.
- Use clear service meanings: facial, massage, body therapy, skin care, wellness, booking, offers, membership, team.
- Do not mix emoji, clip-art and multiple icon libraries in one surface.

## 6. Homepage — locked information architecture

1. Header and navigation.
2. Hero with headline, short intro and appointment/contact actions.
3. Trust/value strip (verified only).
4. Services overview.
5. Featured treatments.
6. About / brand story.
7. Curated generated-photo gallery (label illustrative where needed).
8. Offers/packages/membership only when terms are approved.
9. Genuine reviews only; no invented rating/count.
10. Location/contact with verified information.
11. FAQ with owner-approved answers.
12. Footer with navigation, verified contact and privacy/terms.

No homepage section may invent a fact to fill whitespace. If the content is unknown, hide the section or use neutral non-claiming brand copy approved by the owner.

## 7. Asset inventory and repository paths

Expected paths:
```text
public/brand/
  source/boards/
  source/logo/
  source/photography/
  logo/
  website/hero/
  website/services/
  website/gallery/
  website/textures/
  icons/
  social/
  print/
```

Expected individual filenames once the source binaries are ingested:
- `bss-logo-b3-primary-source.png`
- `bss-logo-b3-light-source.png`
- `bss-logo-b3-monochrome-source.png`
- `bss-logo-b3-monogram-source.png`
- `bss-web-hero-spa-treatment-desktop-master.png`
- `bss-web-photo-reception-reference.png`
- `bss-web-photo-treatment-room-reference.png`
- `bss-web-photo-facial-reference.png`
- `bss-web-photo-body-massage-reference.png`
- `bss-web-photo-products-reference.png`

These are target names, not a claim that files currently exist. Keep source master and optimized derivative separate. Add a manifest row with dimensions, format, SHA-256, source attachment, crop coordinates, intended use, illustrative status and approval.

## 8. UI system — public vs admin

- Public website uses Playfair Display + Montserrat and high-impact editorial layouts.
- Admin OS uses Inter for nearly all controls/data, with Playfair only for occasional page title/brand display.
- Public site root route `/`; admin shell under `/admin`.
- Admin should be calm, dense enough for work, not look like the marketing site. Use Onyx sidebar, Ivory canvas, Warm Beige surfaces, Champagne Bronze focus/active accents.
- Current root Admin Preview's CSS-created “BS” mark is a placeholder only. Replace with actual accepted B3 artwork after binary ingestion. Do not present it as final logo.

## 9. Explicit anti-patterns

- No C3 logo, no new logo concept, no scissors clip-art, no generic lotus as the brand mark.
- No fake phone, email, domain, Instagram, QR code or address variants from mockups.
- No synthetic Google rating, review count, testimonials, dashboard KPIs, revenue, bookings, discount or membership.
- No excessive bronze/gold fills, glitter, metallic gradients, bevels, heavy marble or noisy leaf overlays.
- No inconsistent font families, random border radii or multiple icon packs.
- No stock-like generic spa theme if accepted generated photos exist.
- No generated image presented as actual business premises/staff.
- No inaccessible low-contrast bronze text.
- No unverified business hours, service prices, durations, offers or claims.

## 10. Approval and QA

B3/colour/type/creative direction is owner-approved. Individual export quality and technical use still require QA:
- Confirm correct B3 variation and no distortion.
- Inspect crops at 100%; no AI artefacts, watermark or accidental text.
- Test image focal point on desktop and mobile.
- Verify logo clear space and minimum size; favicon/app icon separately.
- Verify WCAG contrast, keyboard/focus, responsive layout and reduced motion.
- Verify no mockup data leaked into public content.
- Do not call a raster crop vector or a reference thumbnail production-ready.
