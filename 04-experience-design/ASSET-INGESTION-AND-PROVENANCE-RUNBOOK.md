# Approved Brand Asset Ingestion & Provenance Runbook — Black Scissor Spa

**Scope:** Ingest existing accepted assets only. Do not generate or redraw the B3 logo or recreate approved spa photography.
**Creative lock:** Concept B, variation B3 is the immutable approved logo master. Place the exact approved artwork unchanged. If a source binary cannot be accessed, report its exact filename and continue unrelated work.

## 1. Source handling
- Search authorized project assets, conversation attachments, Muse workspace and current repo before asking owner for anything.
- Preserve full source boards unchanged in `public/brand/source/boards/`.
- Copy original B3/logo variation binaries into `public/brand/source/logo/`; never overwrite originals.
- Copy accepted generated spa photography into `public/brand/source/photography/`.
- Make derivatives only in separate optimized folders; keep source-to-derivative mapping.
- If only a composite board exists, crop only the exact selected panel; record crop rectangle and label it raster crop. Never claim vector/editable.
- Do not vector-trace or redraw the mark. Do not make the logo monochrome/recolour/distort unless a specific owner-approved variant exists.

## 2. Required manifest fields
Asset ID; original filename; source location; parent board; source type (generated/photograph/vector/raster crop); dimensions; format; colour profile; SHA-256; licence/consent/provenance; crop coordinates; derivative path; optimization settings; intended placements; approval status; reviewer; date; known limitations.

## 3. Asset QA
- Confirm B3 matches the owner-approved design: interlocking BS monogram, champagne bronze flowing ribbon, restrained leaf, refined BLACK SCISSOR wordmark and SPA descriptor framing. Visual comparison only; do not reinterpret.
- Verify no clipping, compression artifacts, wrong wordmark, incorrect spacing or colour drift.
- Confirm transparent backgrounds where required and sufficient resolution for target use.
- Verify responsive crops for accepted photography; generated scenes remain illustrative, not actual premises, staff, clients or products.
- Preserve accessibility: logo alt text and decorative-image handling; avoid text embedded in image.
- Scan metadata for private location/device information before public publishing.

## 4. Production export set
- Master original source (immutable).
- Web logo lockup, compact mark and favicon only from approved source artwork.
- Light/dark placements only if exact accepted variant exists; otherwise use original artwork on a suitable background, not a fabricated recolour.
- Hero and gallery derivatives in AVIF/WebP with responsive sizes; retain high-quality originals.
- Print exports only after print colour/profile requirements are approved.

## 5. Completion evidence
Asset catalogue row, SHA-256, dimensions, source/parent reference, destination path, derivative link, screenshot comparison, approval state and commit SHA. A file name or visual board screenshot alone does not prove binary ingestion.

## 6. Current constraint
The GitHub text-file integration used for documentation updates does not prove binary files were uploaded. Muse must inspect its authorized asset workspace and repo tree. If a required exact binary is unavailable, record the precise filename, keep that asset-dependent task blocked, and continue implementation tasks that do not depend on it. Never fabricate a tiny preview or placeholder as the approved production master.


## Verified source assets found in Library — 2026-12-18
- `Black Scissor Spa Brand Identity Board.png` — 1536×1024 PNG, SHA-256 `d0e595583afb28dd33d7a1e03c6855c54210aed47b514e8930660bb8a947bc90`. The composite board was inspected; exact B3 primary lockup and variants are visible, but a separate transparent logo file has not yet been located.
- `Luxurious Warmly Lit Spa Retreat.png` — 1672×941 PNG, SHA-256 `9b7783e070fe718256f276ed4cb5e7bf202073be21cae8b81a95bfe75dcb8f4c`. Standalone accepted desktop hero candidate was inspected; dark negative space left, warm treatment room focal point right.
- Additional composite reference boards found: `Black Scissor Spa Brand Visual Board.png`, `Black Scissor Spa Brand Audit Board.png`, `Black Scissor Spa Brand Board.png`, `Black Scissor Spa Brand Roadmap.png`, `Black Scissor Spa Brand Board(1).png`, `Black Scissor Spa Brand System Board.png`, `Black Scissor Spa Brand Presentation.png`.
- One older board contains `#B9895B`; use the later locked `#B8995B` palette. Do not let an older visual board override the final design lock.

These files are located in the Library, not yet committed as Git binaries. Muse must ingest them from its authorized workspace, preserve originals, record paths/checksums and make derivatives separately. A standalone transparent B3 export remains unlocated; use only exact crop from approved composite if necessary and label it raster crop.
