# Creative, Brand Applications & UI Visual System — Black Scissor Spa

**Status:** Approved visual direction + proposed design specification. The generated visuals are concept mockups only; they are not production screens, verified business data, final artwork or proof of implemented functionality.
**Brand:** Black Scissor Spa
**Source of truth:** This repository. Keep all brand, UX and campaign decisions consolidated here.

## 1. Core visual direction

- Positioning: premium, calm, modern spa and beauty experience; elegant rather than flashy.
- Core palette direction: deep black, champagne bronze/gold and warm ivory/cream.
- Supporting neutrals: soft taupe and restrained sage/olive may be used sparingly in photography or secondary surfaces, not as competing brand colours.
- Logo: approved BS ligature with flowing bronze ribbon and leaf accent; BLACK SCISSOR wordmark; SPA descriptor.
- Tone: confident, welcoming, soothing, clean, professional and service-led.
- Photography: authentic, tasteful spa environments and treatment details; warm natural lighting, clean linens, oils, hands-at-work, calm interiors and real approved staff/service imagery. Obtain model/property permissions. Never imply a treatment result that cannot be substantiated.
- Avoid: neon, clutter, generic clip-art, heavy ornamental borders, overuse of gold gradients, cheap discount graphics, overly sexualized imagery, fake before/after claims, and unreadable script fonts.

## 2. Logo formats and usage matrix

| Asset / lockup | Primary use | Required treatment |
|---|---|---|
| Stacked primary | Signboard, posters, brochure cover, social profile when square | Full monogram + BLACK SCISSOR + SPA |
| Horizontal lockup | Website header, email signature, invoice header, letterhead | Monogram left; wordmark right |
| Standalone BS monogram | App icon, favicon, social avatar, watermark | Simplified, small-size tested |
| Light-background version | Ivory/white website, paper, packaging | Black mark + bronze accent |
| Dark-background/reversed version | Black/dark banners, uniforms, dark website sections | Light mark/wordmark with bronze accent |
| One-colour black | Stamp, low-cost printing, forms | Single ink; no metallic effects |
| One-colour white | Dark fabric, dark signage, photo overlays | Single white ink |
| Bronze-accent version | Premium campaign and gift/membership collateral | Bronze used as accent, not body text |
| Transparent PNG | Digital overlays, presentations, social artwork | Transparent background, no baked-in canvas |
| SVG | Website, app, responsive UI, scalable print workflows | Clean editable vector paths |
| PDF | Print vendor handoff and proofing | Print-ready export after dimensions/bleed are known |
| Favicon set | Browser tabs and shortcuts | Simplified monogram, multiple sizes |
| App icon set | PWA/mobile shortcut if needed | Monogram centred with safe padding |

### Clear-space and sizing
- Reserve clear space around the logo equal to at least the width of the monogram's main vertical stroke (final measurement to be documented from vector master).
- Never stretch, skew, rotate, recolour arbitrarily, add shadows, or place on visually noisy photos.
- Do not use the full stacked lockup at tiny sizes; switch to the monogram.
- Final pixel/mm minimum sizes must be measured from the actual vector artwork, not guessed.

### Asset delivery checklist
- SVG source master; PDF vector export; transparent PNG at 1x/2x/4x; horizontal and stacked lockups; icon-only mark; light/dark; black-only/white-only; favicon package; social avatar crop; print proof; font licence/source record.
- Keep editable master and exported deliverables versioned in one approved brand-assets folder in the repository or an approved asset store.
- The supplied reference and generated concept images are not substitutes for a professionally reconstructed vector master.

## 3. Colour system — provisional, not final sampled values

| Token | Direction | Usage |
|---|---|---|
| Brand Black | Near-black | Logo, primary text, admin sidebar, premium campaign base |
| Champagne Bronze | Muted warm metallic | Logo accent, key icons, dividers, primary CTA accent |
| Warm Ivory | Soft cream | Main web/app canvas, cards, stationery |
| Soft Taupe | Warm neutral | Secondary surfaces, separators, muted labels |
| Sage/Olive (optional) | Desaturated natural green | Small supporting accent in wellness photography/secondary tags only |
| Semantic green/amber/red/blue | Accessible status colours | Success, warning, error and informational state; never replace status text |

Exact HEX/RGB/CMYK values must be sampled from approved artwork and validated for contrast, screen consistency and print proof. Avoid bronze for small body text when contrast is insufficient.

## 4. Typography

- Display / brand headings: refined editorial serif similar in character to the logo wordmark; choose a commercially usable font with verified licence.
- UI / body / data: highly legible sans-serif with strong numerals and Devanagari support if Hindi UI is required.
- Use serif sparingly for page titles, campaign headlines and brand moments.
- Use sans-serif for forms, tables, buttons, navigation, metrics and long text.
- No decorative script for operational information.
- Final font family, weights, line heights and licences remain to be selected and tested.

## 5. Design tokens and components

Define centrally: colour tokens; typography scale; spacing scale; responsive breakpoints; content widths; radii; borders; shadows; icon style; motion durations; focus ring; chart palette; z-index layers.

Reusable components:
- App shell, sidebar, topbar, breadcrumbs, page title and role switcher.
- Buttons (primary, secondary, tertiary, destructive), icon buttons and links.
- Search, filters, date/time controls, form fields and validation.
- KPI tiles, charts, data tables, status chips and empty states.
- Booking calendar, appointment card, staff/room lane, waitlist and availability.
- Customer profile, service cards, package balance and consent capture.
- POS cart, payment state, invoice, refund and end-of-day close.
- Stock item, stock movement, supplier and purchase order.
- Content card, campaign preview, approval state and social calendar.
- Notification, toast, modal, drawer, confirmation, error and retry states.
- AI insight card with evidence/source, freshness and explicit approval action.
Every component requires documented loading, empty, error, disabled, focus, permission-denied and success states where relevant.

## 6. Spa OS information architecture

Primary navigation:
1. Command Center
2. Bookings
3. Customers (CRM)
4. Operations
5. Sales & Finance
6. Growth Studio
7. Inbox
8. Website
9. Reports & Analytics
10. Administration

AI Copilot is contextual and permission-aware; it is not an unrestricted separate product. Automations appear inside the relevant workflows, with shared execution logs/controls available to authorized administrators. Integrations live under Administration → Settings → Integrations and are Super Admin controlled.

### Role-specific home screens
- Owner/Super Admin: business overview, exceptions, approvals, finance summary, retention, performance and system health.
- Manager: day schedule, team coverage, room capacity, operational issues and tasks.
- Front desk: today's appointments, quick booking, walk-ins, check-in, checkout and customer lookup.
- Therapist/staff: personal schedule, assigned services, approved notes, breaks and tasks only.
- Marketing: content calendar, campaign drafts, approvals, inbox and reputation.
- Finance: payments, invoices, refunds, settlements and daily close.

## 7. Screen inventory and visual behaviour

| Screen | Main content | Primary actions |
|---|---|---|
| Command Center | Today's bookings, verified revenue, room occupancy, pending approvals, exceptions | New booking, view schedule, resolve alert |
| Booking calendar | Day/week view, staff and room lanes, booking status, capacity | Create, reschedule, cancel with policy checks |
| Quick booking | Customer, service, duration, staff/room availability, consent | Check availability, confirm booking |
| Customer 360 | Contact/consent, visit history, preferences, packages, feedback | Add note, rebook, follow up |
| Services & packages | Service catalogue, price/duration, add-ons, package rules | Edit after authorization |
| Staff & shifts | Skills, availability, roster, leave, permissions | Assign shift, request/approve leave |
| Rooms & resources | Three treatment-room capacity is owner-reported; exact mapping to confirm | Allocate room/equipment |
| Front desk / POS | Cart, service, products, discounts, tax, payment status | Take payment, issue invoice |
| Finance | Daily close, refunds, settlement and expense evidence | Reconcile, approve refund |
| Inventory | Stock on hand, reorder threshold, supplier, movements | Receive stock, draft purchase order |
| Growth Studio | Campaign calendar, creative briefs, caption drafts, approval and publishing status | Create draft, approve, schedule |
| Inbox & reviews | Customer enquiries, conversation status, review requests | Reply, assign, escalate |
| Website | Approved service pages, FAQs, booking CTA, SEO metadata | Preview, publish with approval |
| Reports | Revenue/booking/retention/staff utilisation with date/source context | Filter, export if permitted |
| Administration | Users, roles, settings, audit, integrations and system controls | Super Admin actions only |

All metrics in mockups must be clearly marked SAMPLE/DEMO until live data is connected and verified. Do not assume the sample values shown in concept art are real spa performance.

## 8. Marketing and creative direction

### Creative pillars
1. Treatment spotlight: one service, sensory detail, what the experience includes, clear booking CTA.
2. Calm ritual / atmosphere: interiors, preparation, clean linens, oils, ambience, staff professionalism.
3. Education and trust: service process, hygiene standards, FAQs, aftercare only when approved by qualified business personnel.
4. Offers and packages: clear validity, inclusions, exclusions, terms and real availability.
5. Membership / loyalty: verified benefits, transparent terms, renewal/cancellation details.
6. Social proof: genuine reviews/testimonials with permission; no fabricated ratings.
7. Brand storytelling: staff, values, facilities and customer experience without unsupported claims.

### Creative formats to prepare
- Instagram/Facebook: 1080×1350 feed portrait, 1080×1080 square, 1080×1920 stories/reels cover.
- Google Business Profile: current platform-compliant square/landscape photos and posts; verify current specifications at publishing time.
- Website: desktop/mobile hero banners, service category tiles, offer strip, booking CTA panels.
- Ads: platform-specific static and vertical video variants; create multiple message hooks, not just resized copies.
- Print: A4/A5 flyers, tri-fold brochure, service menu, price list, gift voucher, membership card, visiting card, letterhead, invoice and appointment card.
- Physical brand: signboard, reception signage, room labels, staff uniform/apron embroidery, product/gift packaging.
- Messaging: WhatsApp-approved templates, booking confirmation/reminder artwork where supported, email header/signature.

Dimensions are working design canvases, not a promise that every platform accepts every placement. Check live platform specifications before export.

### Layout recipe
- Logo placed with consistent safe margin.
- One clear headline, one supporting sentence, one primary CTA.
- One focal photograph or treatment detail; avoid collage overload.
- Strong text/background contrast and generous whitespace.
- Keep key offer terms readable; include validity and conditions.
- Maintain a consistent black/ivory/bronze identity; reserve gold for highlights.
- Never invent price, discount, service result, availability, customer quote or treatment claim.

### Example campaign concepts (copy placeholders only)
- “A quieter moment, just for you.” — atmosphere / experience campaign.
- “Make time for your reset.” — service discovery campaign.
- “Your next self-care ritual starts here.” — booking campaign.
- “Thoughtful care. A calmer experience.” — trust and brand campaign.
These are creative directions, not approved claims or active promotions.

## 9. Website and customer booking experience

- Premium, calm, image-led homepage with clear service discovery and booking CTA.
- Service details show owner-approved description, duration, price, preparation/aftercare, suitability caveats and policies.
- Booking flow: choose service → choose available slot → customer details → consent/policy confirmation → booking confirmation.
- Mobile-first; avoid forcing account creation before booking unless required.
- Show actual availability only; prevent double-booking and clearly handle unavailable slots.
- Customer portal may support booking history, reschedule/cancel under policy, package balance and preferences when implemented.
- Accessibility, privacy and consent must be designed into every form.

## 10. Responsive and accessibility rules

- Desktop: full admin shell, dense data tables, multi-lane calendar.
- Tablet: front-desk-first layout, touch-friendly controls, condensed navigation.
- Mobile: staff personal schedule and customer booking; avoid squeezing desktop tables onto phone.
- Meet WCAG 2.2 AA as target: contrast, keyboard, visible focus, labels, screen-reader semantics, reduced motion and non-colour status cues.
- Use large touch targets, clear destructive-action confirmation and safe undo/recovery where possible.

## 11. Motion and interaction language

- Subtle 150–220ms transitions for hover, drawers and state changes.
- No parallax or decorative animation in operational workflows.
- Skeletons only when data is genuinely loading; never use fake loading to disguise missing functionality.
- Success feedback names the completed action; errors explain recovery.
- Confirm irreversible financial, booking and customer-data actions.

## 12. Generated concept references

The accompanying generated concept boards illustrate the intended visual direction:
- Owner Command Center dashboard concept: sidebar, KPI cards, appointments, exceptions, revenue visual and quick actions.
- Brand application board concept: logo usage, palette, typography, Spa OS overview, mobile booking, social campaign and offline collateral examples.

They are visual inspiration only. The dashboard figures, dates, names, modules and campaign examples shown are synthetic placeholders. Rebuild final UI from approved requirements, actual business discovery and tested design tokens.

## 13. Delivery sequence

1. Confirm business facts, services, policies, hours, prices, room/staff mapping and brand references.
2. Reconstruct approved logo into editable vector master and export pack.
3. Finalize sampled palette, fonts, type scale, spacing and accessibility tokens.
4. Create Figma-quality prototypes (or equivalent editable design source) for Command Center, calendar, quick booking, customer profile, POS and mobile booking.
5. Validate with owner and front-desk/staff users.
6. Build reusable components and responsive UI.
7. Implement domain workflows and real data; test role permissions, booking integrity and error states.
8. Create campaign templates and publishing workflow with approval gates.
9. Run visual regression, accessibility, responsive and usability tests before release.

## 14. Open decisions and dependencies

- Exact business address and approved contact details.
- Confirmed service catalogue, pricing, duration, policies and operating hours.
- Whether customer booking should be website-only or also PWA/mobile app.
- Most-used reception device and staff devices.
- Languages required (English/Hindi/other).
- Existing interior, signage, uniform and social-media references.
- Actual social handles, booking channels, offer rules and photography permissions.
- Final font selection/licence, exact colour values, logo vector and trademark review.
