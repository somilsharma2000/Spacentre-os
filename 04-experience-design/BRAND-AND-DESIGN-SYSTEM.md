# Brand Identity & Visual Design System — Black Scissor Spa OS

**Status:** Design brief and decision framework only. No final logo, palette, typography or production UI has been approved or implemented.  
**Owner approval required:** Logo direction, brand tone, visual references and final identity.

## 1. Brand architecture

- Business brand: Black Scissor Spa.
- Product: dedicated Black Scissor Spa OS (internal business operating system).
- The customer-facing spa identity and internal admin product should feel related, but the admin UI must optimize operational clarity rather than imitate a promotional spa website.
- Do not create a separate software company brand or SaaS identity unless the owner approves it.

## 2. Brand attributes

Target attributes: premium, calm, confident, clean, modern, welcoming, precise and trustworthy. Avoid clutter, generic beauty clip-art, overly ornate luxury clichés, aggressive neon, illegible scripts and scissors imagery that feels like a barbershop unless the owner explicitly prefers it.

## 3. Logo exploration brief

Explore at least four genuinely distinct directions before selection:
1. **Monogram:** custom BS / B-S ligature; compact, memorable, suitable for app icon and favicon.
2. **Wordmark:** refined BLACK SCISSOR typography with SPA descriptor; strongest name recognition.
3. **Abstract emblem:** minimal geometric mark inspired by balance, care, precision or a calm treatment ritual; avoid literal stock spa symbols.
4. **Signature/scissor-inspired mark:** subtle abstract reference to the name, executed elegantly so it does not look like a haircut-only salon.

For each direction prepare:
- Primary horizontal lockup, stacked lockup and standalone icon.
- Black/white/one-colour variants.
- Light and dark background tests.
- Small-size legibility test (favicon/app icon).
- Clear-space and minimum-size rules.
- Editable/vector master (SVG/PDF) and transparent PNG exports after approval.
- Originality/trademark similarity review before commercial use; visual exploration is not trademark clearance.

## 4. Visual system principles

- Use a restrained palette with semantic tokens (background, surface, text, muted, border, primary, accent, success, warning, danger); exact hex values remain undecided until logo direction and contrast testing.
- Use a highly readable UI typeface for operational data; a display face may be used sparingly for brand moments.
- Define spacing scale, responsive grid, layout widths, corner radii, elevation, border treatment, icon stroke, chart rules and motion durations.
- Use WCAG 2.2 AA contrast as the target; verify text, controls, focus indicators and chart distinctions.
- Avoid relying on colour alone for status.
- Use real, approved spa photography only where it improves customer experience; do not use decorative stock imagery in operational dashboards.

## 5. Product UI components

Design and document reusable variants for:
- App shell, sidebar/top navigation, page header and breadcrumbs.
- Buttons, links, icon buttons and destructive actions.
- Text inputs, selects, date/time pickers, search and filters.
- Tables, data grids, cards, KPI tiles and charts.
- Calendar, appointment cards, staff/room lanes and availability states.
- Customer profile, service catalogue and package balance.
- POS cart, payment state, invoice and refund confirmation.
- Toasts, banners, dialogs, drawers, empty states and error recovery.
- Approval queue, automation status, integration connection state and audit timeline.

Each component needs states: default, hover, focus, active, disabled, loading, success, warning and error where applicable.

## 6. UX rules

- Owner sees decisions, exceptions and business outcomes first.
- Front desk sees today's appointments and fast booking/check-in/checkout.
- Staff sees only their schedule, tasks and permitted service context.
- Keep advanced settings behind role-appropriate controls.
- Use plain language; do not expose API, queue, database or internal IDs to ordinary users.
- Make high-frequency tasks achievable with minimal steps and safe defaults.
- Provide undo/recovery where safe; confirm destructive and financial actions.
- Responsive desktop/tablet/mobile; test front desk tablet use early.
- Support keyboard navigation, screen readers, visible focus and reduced motion.

## 7. Design process and approvals

1. Collect owner preferences and any existing signboard, interior, website or social brand references.
2. Present distinct logo directions; owner selects one direction or requests revisions.
3. Refine chosen mark and validate small/large, monochrome and background variants.
4. Approve colour/type system and accessibility contrast.
5. Build tokens and component library.
6. Prototype key flows: owner dashboard, booking calendar, quick booking, customer profile, check-in, POS checkout and settings.
7. Test with owner/staff; revise before coding.
8. Implement system in Phase 4 and maintain visual regression checks.

## 8. Acceptance criteria

- Owner has explicitly approved the logo direction and final files.
- Logo remains legible in app icon, favicon, signage and monochrome.
- Colour contrast and typography pass accessibility review.
- All core screens use shared tokens/components, not one-off styling.
- Responsive prototypes pass owner/staff usability review.
- UI has complete loading, empty, error, permission-denied and partial-success states.
- No placeholder logo, fake data, dead buttons or inconsistent component styling is presented as finished.

## 9. Open decisions

- Is the spa brand primarily black/white, warm neutral, earthy, or another direction?
- Should the logo emphasize the words, initials, or an abstract emblem?
- Is the scissor reference desired or should it be avoided?
- What existing signboard/interior/social identity should be retained?
- Which languages are needed in the customer-facing experience?
- Which device is used most at reception: desktop, tablet or phone?
