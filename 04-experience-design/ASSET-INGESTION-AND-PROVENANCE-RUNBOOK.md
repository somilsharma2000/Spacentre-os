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
