# Asset Catalogue & Provenance — Black Scissor Spa

Status: Initial inventory from owner-shared generated boards. Individual binaries must be ingested into the repository by Muse.
Latest owner decision (2026-12-18): B3 and generated logo/photography are accepted; no external-original recovery prerequisite.

## Accepted source boards

| Source | Contents | Use |
|---|---|---|
| a_detailed_polished_brand_visual_board_and_audit.png | B3 logo system, palette, typography, photo direction, icons, patterns, mockups | Canonical visual direction |
| a_premium_brand_identity_presentation_board_for_b.png | B3 lockup and variations, colour versions, type | Logo presentation reference |
| a_detailed_high_end_brand_visual_board_layout_for.png | Website/brand system, photos, icons, textures | Website and creative reference |
| a_detailed_high_end_brand_visual_board_poster_for.png | Brand audit, photos, applications, roadmap | Brand QA and application reference |
| Black Scissor Spa Brand System Board.png | Brand system, admin dashboard, mobile concept, social/offer creative | Cross-product reference |

These are composite boards, not individual final exports. Preserve originals and document crops.

## Asset families

| ID | Asset | Primary use | Notes |
|---|---|---|---|
| BSS-LOGO-001 | B3 primary lockup | Website header/footer | Accepted generated artwork |
| BSS-LOGO-002 | B3 reversed/dark | Dark surfaces | Accepted board variant |
| BSS-LOGO-003 | B3 light | Light surfaces | Accepted board variant |
| BSS-LOGO-004 | B3 monogram | Favicon/app/admin | Test at 16–32 px |
| BSS-PHOTO-001 | Reception/interior | About/gallery | Illustrative, not actual premises |
| BSS-PHOTO-002 | Treatment room | Homepage hero | Illustrative |
| BSS-PHOTO-003 | Facial treatment | Skin care page | Illustrative |
| BSS-PHOTO-004 | Body massage | Massage page/hero | Illustrative |
| BSS-PHOTO-005 | Spa products still-life | Service detail/gallery | Does not prove actual product stock |
| BSS-TEXTURE-001 | Dark marble/warm stone | Background | Keep subtle |
| BSS-TEXTURE-002 | Botanical/leaf shadow | Light sections | Protect text contrast |
| BSS-GRAPHIC-001 | Bronze wave/leaf/divider | Decoration | Not a new logo |
| BSS-APP-001 | Card/towel/product/uniform/bag mockups | Brandbook | Concept mockups only |

## Business data status

An owner-sourced street-address transcription exists in project context. Exact street address is intentionally omitted from this public repository; map pin and postcode remain unverified.

Phone candidates exist in owner-supplied source material. Exact numbers are intentionally omitted from this public repository pending verification and publication approval.

Unknown: opening hours, map pin, postcode, email, domain, social handle, legal entity, services, prices, durations, offers, staff credentials, policies and genuine reviews.

Synthetic board placeholders that must not be published: +91 98765 43210, connect@blackscissorspa.in, www.blackscissorspa.in, @blackscissorspa, QR code, 4.7/128 reviews, 24 bookings, ₹56,800 revenue, 87% utilization, 30% OFF and sample membership benefits.

## Binary intake workflow

1. Locate actual owner-shared generated image binaries in authorized project/chat assets or Muse local workspace.
2. Copy unchanged source boards to public/brand/source/boards/.
3. Copy individual generated photos and accepted B3 variants to public/brand/source/.
4. Create optimized derivatives separately; retain originals.
5. Record SHA-256, size, dimensions, format, source, crop coordinates, illustrative status and owner approval.
6. Verify every path in local build. If inaccessible, request exact missing filename; never regenerate.

## Additional standalone approved hero source found in conversation assets
- Filename: `a_luxurious_spa_treatment_room_interior_moody_war.png`
- Description: wide landscape premium spa treatment room; deliberately dark negative-space area on left; massage bed and warm amber-lit vanity/shelves on right; ivory linens, bronze fixtures, candle, amber bottle, flower and greenery.
- Intended use: desktop homepage hero source (not yet committed to Git binary tree).
- Status: owner accepts this generated visual direction. Use the existing image; do not regenerate. Create a separately composed mobile version only if no accepted portrait source is present.
- Do not use the 320px preview as a production image. Do not upscale a low-resolution crop to claim high resolution.
- Other accepted photography subjects (reception, treatment room, facial, massage, products) are visible in the generated visual boards. Extract/crop only when the binary board is accessible and the crop resolution is sufficient. Record parent board and crop bounds.


## Asset location verification — 2026-12-18 (Library search + binary inspection)

The following exact Library assets were found and their bytes were materialized and inspected. Hashes below are SHA-256 of the materialized source bytes.

| Asset ID | Exact Library filename | Dimensions / format | SHA-256 | Verified status |
|---|---|---|---|---|
| BSS-BOARD-001 | Black Scissor Spa Brand Identity Board.png | 1536×1024 PNG | `d0e595583afb28dd33d7a1e03c6855c54210aed47b514e8930660bb8a947bc90` | Source board inspected; exact B3 primary lockup and variants visible; composite, not isolated transparent logo |
| BSS-PHOTO-002 | Luxurious Warmly Lit Spa Retreat.png | 1672×941 PNG | `9b7783e070fe718256f276ed4cb5e7bf202073be21cae8b81a95bfe75dcb8f4c` | Standalone approved hero scene inspected; wide landscape, dark negative space left and warm spa focal point right; illustrative only |

Important reconciliation:
- The hero asset is the standalone Library image corresponding to the previously accepted wide treatment-room hero description. The filename in Library is `Luxurious Warmly Lit Spa Retreat.png`; do not treat the earlier descriptive filename as a second asset or regenerate it.
- The B3 master appears inside the brand identity composite board. A separate transparent B3 binary has not yet been located. Muse may crop only the exact B3 panel/lockup if resolution and crop bounds are recorded; do not redraw, vector-trace, reinterpret or fabricate transparency.
- The inspected board shows an older bronze swatch `#B9895B`. This is superseded by the latest approved canonical `#B8995B` in FINAL-VISUAL-DESIGN-LOCK.md. Do not copy the old swatch into current CSS or exports.
- The hero image was inspected and is suitable as the accepted desktop source candidate. It has not been committed to the GitHub binary tree by this text-only update. Muse must copy the exact Library source into the repo asset path, verify SHA-256, then create responsive derivatives separately.
- Other composite boards found in Library: `Black Scissor Spa Brand Visual Board.png`, `Black Scissor Spa Brand Audit Board.png`, `Black Scissor Spa Brand Board.png`, `Black Scissor Spa Brand Roadmap.png`, `Black Scissor Spa Brand Board(1).png`, `Black Scissor Spa Brand System Board.png`, `Black Scissor Spa Brand Presentation.png`. These are reference boards, not separate logo binaries; inspect before extracting any asset and preserve originals.

Binary status remains **PARTIALLY LOCATED / NOT YET COMMITTED**. Do not report asset ingestion complete until exact source/derivative files exist in GitHub and the manifest paths/checksums are verified from the repository tree.
