## Goal

Rework the entire Vinex Park site into a calmer, more minimal visual system while making it noticeably more informative. Current pages lean ornamental (uppercase Archivo Black headlines, decorative blocks, 3D hero, gradient overlays). The new direction is editorial real-estate: lots of whitespace, restrained typography, asymmetric 60/40 layouts, and structured data blocks (project stats, unit mix, location facts, sustainability specs).

## Design system (src/styles.css)

- **Palette — Forest & Moss**
  - `--charcoal` (primary): `oklch(0.30 0.045 150)` ≈ `#1a3c2a`
  - `--stone-warm` (mid green): `oklch(0.45 0.055 150)` ≈ `#2d5a3d`
  - `--gold` token repurposed → kept name for compatibility, but value becomes deep moss accent `oklch(0.62 0.07 150)` ≈ `#5a8a5c`
  - `--gold-soft` → pale sage `oklch(0.84 0.06 150)` ≈ `#a0c49d`
  - `--cream` → near-white `oklch(0.985 0.005 120)`
  - `--background` → `oklch(0.985 0.005 120)` (almost white)
  - `--foreground` → `--charcoal`
  - `--border` → very low-contrast warm grey, ~`oklch(0.90 0.008 150)`
- **Typography (loaded via `<link>` in `__root.tsx`)**
  - `--font-display: "Urbanist", system-ui, sans-serif`
  - `--font-body: "Epilogue", system-ui, sans-serif`
  - Headings: `font-weight: 600` (not 900), `text-transform: none` (remove forced uppercase), `letter-spacing: -0.025em`, `line-height: 1.05`
  - Body: 16/1.6, weight 400
  - New `eyebrow` style: 11px, weight 500, tracking `0.18em`, color `--stone-warm` (not gold)
  - New utility `.mono-stat` for numeric stats (tabular-nums, slightly tighter tracking)
- **Spacing & ornament**
  - Remove `--shadow-elegant` heaviness; soften to barely-there
  - Replace `gold-rule` with a 24px hairline in `--charcoal/30`
  - `container-luxe` keeps max-w-7xl but adds vertical rhythm helpers `.section-y` (`py-24 md:py-32`)
  - Add `.spec-row` utility: flex row, label left in muted color, value right in `mono-stat`, hairline border-bottom

## Components

- **New `src/components/SpecRow.tsx`** — `{ label, value, unit? }` row used in stat blocks across pages.
- **New `src/components/StatGrid.tsx`** — Asymmetric 60/40 grid: left = section title + short paragraph, right = list of `SpecRow`s. Reused on About, Residences, Location, Mall.
- **New `src/components/PageHero.tsx`** — Minimal hero: eyebrow + serifless oversized headline + one-line subtitle + a thin row of 3–4 inline stats (e.g., "640 residences · 6.5 ha · 2026 delivery"). Replaces `SectionHero` everywhere except home.
- **Edit `src/components/SectionHero.tsx`** — Strip background image treatments to a flat charcoal band with the new hero composition; keep the export so existing imports still work, but route most pages to `PageHero` instead.
- **Edit `src/components/SiteHeader.tsx`** — Slimmer header: smaller wordmark, lighter weight, remove uppercase nav, switch to sentence-case `text-sm` links with `--stone-warm` hover.
- **Edit `src/components/SiteFooter.tsx`** — Single hairline divider, three-column info-dense footer (project facts, contact, legal); drop decorative gold rule.
- **Edit `src/components/Building3D.tsx`** — Strip ornament: monochrome volumes in `--charcoal` / `--stone-warm` / `--cream`, remove faux window grids, remove gold edges, keep only the massing + ground plane. Auto-rotation slowed and lighter.
- **Edit `src/components/ResidencesHero3D.tsx`** — Replace gradient overlays with a flat cream background, charcoal type, 3D massing on the right rendered in monochrome. Add inline stat row under the subtitle.

## Pages (placeholder data clearly marked with `{/* TODO: real data */}`)

All pages adopt asymmetric 60/40 sections via `StatGrid`. Every page gets a `PageHero` with an inline stat row.

- **`src/routes/index.tsx` (Home)** — New structure:
  1. Minimal hero: project name, one-line positioning, inline stats (`640 residences · 6.5 ha · 12 floors · 2026`).
  2. "The project" — asymmetric block with paragraph + spec rows (location, plot size, GFA, units, parking, green area).
  3. "Unit mix & pricing" — table-like grid: type / size range / starting price / availability.
  4. "Location & connectivity" — asymmetric: short paragraph + spec rows (airport, centre, university, mall, schools — minutes by car).
  5. "Sustainability & specs" — energy class, U-values, materials, certifications.
  6. Quiet CTA strip (no gradient).
- **`src/routes/residences.tsx`** — Keep `ResidencesHero3D` (now monochrome). Add a new "Project stats" `StatGrid` directly under the hero. Simplify unit explorer cards (remove ornamental SVG plan, replace with hairline-bordered card showing type, size, orientation, price-from). Amenities become a two-column `SpecRow` list, not icon grid.
- **`src/routes/about.tsx`** — Convert ornamental sections to asymmetric editorial blocks; keep "Why Vinex Park" comparison but rerender as a clean data table (hairline borders, no shadows).
- **`src/routes/location.tsx`** — Replace decorative hero with `PageHero` + asymmetric block of distance/time spec rows; map placeholder stays but in a hairline-bordered frame.
- **`src/routes/mall.tsx`** — Same treatment: hero + stat grid (GLA, anchor tenants count, parking, opening date) + simple tenant-category list.
- **`src/routes/contact.tsx`** — Two-column: form left, contact spec rows right (address, phone, email, hours, sales office).
- **`src/routes/news.tsx`** — Strip cards to hairline list rows with date, category, title, one-line excerpt.
- **`src/routes/viewer.tsx`** — Untouched (it's the standalone 3D viewer tool).

## Fonts loading

Add Google Fonts `<link>` tags for Urbanist (400, 500, 600, 700) and Epilogue (400, 500, 600) in `src/routes/__root.tsx` `head().links`. Remove Archivo Black/Anton references. Do **not** `@import` URLs in `src/styles.css`.

## i18n

All new copy goes through existing `useT()` so Albanian translations continue to work via the existing dictionary. Add new keys (stat labels, section titles) to `src/lib/i18n.tsx`. Numeric values stay as raw strings.

## Out of scope

- No new dependencies.
- No backend / Lovable Cloud changes.
- No changes to `/viewer` or to routing.
- No new images — replace photo-driven heroes with type-driven ones.
- 3D building stays CSS-only; only its palette/ornament changes.

## Technical notes

- Update `@theme inline` block in `src/styles.css` for the new color tokens and font variables.
- Replace forced `text-transform: uppercase` on headings; switch to per-component uppercase only for eyebrows.
- Add `.spec-row`, `.section-y`, `.hairline`, `.mono-stat` utilities via `@utility`.
- Keep all existing semantic tokens (`--primary`, `--secondary`, etc.) wired to the new palette so shadcn components stay consistent.
- Verify build after edits.
