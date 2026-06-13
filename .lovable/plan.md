## Goal

Swap the placeholder stats and copy across the site with the real project information from the uploaded Vinex Park 2026 catalog. Keep the existing minimalist Forest & Moss design system, layouts, and 3D hero — only the content changes.

## Source of truth (from the catalog)

**Tagline:** "Ku inovacioni takohet me natyrën!" / "Where innovation meets nature."

**About (rewritten from catalog page 2):** Vinex Park is a mixed-use development by Vinex sh.p.k., combining residences, a park, and a shopping center in Viti, Kosovo. Emphasis on sustainable construction, modern architecture, and harmony with nature.

**Unit mix — Blloku Banesorë 1 (Residential Block 1), floors 1–9:**

| Type | Rooms | Area |
|---|---|---|
| Tipi 1 | 3-bedroom | 120.18 m² |
| Tipi 2 | 3-bedroom | 137.10 m² |
| Tipi 3 | 2-bedroom | 87.77 m² |
| Tipi 4 | 2-bedroom | 86.68 m² |
| Tipi 5 | 1-bedroom | 61.51 m² |
| Tipi 6 | 3-bedroom | 123.00 m² |
| Tipi 7 | 3-bedroom | 121.28 m² |

**Unit mix — Blloku Banesorë 2 (new types):**

| Type | Rooms | Area |
|---|---|---|
| Tipi 1 | 2-bedroom | 103.69 m² |
| Tipi 2 | 3-bedroom | 131.27 m² |
| Tipi 3 | 2-bedroom | 99.08 m² |

**Building specs:** 9 floors, two residential blocks, shopping center (Qendra Tregtare), city park ("Parku i Qytetit në qendër të Vitis").

**Amenities / sustainability:**
- Waste lift on every floor ("Lifti i mbeturinave në çdo kat")
- Individual heat pumps per residence ("Pompat termike për çdo banorë")
- City park and recreation areas

**Location:** Rr. Preshevës, 61000 Viti, Kosovë

**Contact:**
- Manager: +383 (0)44 874 177
- Architect: +383 (0)44 638 508
- Labi: +383 (0)45 270 856
- Email: vinexshpk@gmail.com

## Changes

### `src/lib/i18n.tsx`
Add/update keys for: tagline, about paragraphs (3 blocks from catalog), unit type labels, amenity labels (waste lift, heat pumps, city park), contact roles, address. Keep Albanian + English in sync.

### `src/routes/index.tsx` (Home)
- Hero subtitle → catalog tagline.
- Inline hero stats → `2 blocks · 9 floors · 10 unit types · Viti, Kosovo` (replace fictional `640 residences · 6.5 ha`).
- "The project" block → rewritten about copy.
- "Unit mix" StatGrid → real 10-row table (type, rooms, area) grouped by block.
- "Sustainability & specs" → waste-lift-per-floor, individual heat pumps, city park, modern construction.
- Remove invented numbers (parking spaces, GFA, energy class) that the catalog does not state.

### `src/routes/residences.tsx`
- ResidencesHero3D stats → `10 unit types · 9 floors · 2 blocks · 61–137 m²`.
- "Project stats" StatGrid → real unit ranges and block info.
- Unit explorer cards → render all 10 real types as hairline cards (Type, Rooms, Area, Block, Floors 1–9). Remove fictional pricing (catalog has none).
- Amenities SpecRow list → waste lift, heat pumps, park, shopping center, parking (generic, no count).

### `src/routes/about.tsx`
- Replace placeholder editorial blocks with the 3-paragraph catalog about copy (translated).
- "Why Vinex Park" data table → real differentiators: heat pumps per unit, waste lift per floor, integrated park, on-site shopping center.

### `src/routes/location.tsx`
- Hero + StatGrid → real address (Rr. Preshevës, Viti) and the city-park positioning. Remove invented distances/minutes; replace with neutral descriptors ("City center of Viti", "Adjacent to Parku i Qytetit") until the user provides distances.

### `src/routes/mall.tsx`
- Reframe as "Qendra Tregtare" with catalog-grounded copy. Remove invented GLA / anchor counts; keep simple description.

### `src/routes/contact.tsx`
- Right column SpecRows → real address, 3 real phone contacts with roles (Menaxheri, Arkitekti, Labi), real email.

### `src/routes/news.tsx`
- Keep structure, swap placeholder items for "Catalog 2026 published" entry; mark others as `TODO: real news`.

### `src/components/SiteFooter.tsx`
- Address, phone, email → real values from catalog.

### Header / metadata
- `src/routes/__root.tsx` meta description → catalog tagline.
- Per-route `head()` titles unchanged in structure; descriptions tightened to catalog facts.

## Out of scope (ask before doing)

- Importing floor-plan / render images from the PDF into the site as real assets.
- Inventing prices, delivery dates, energy class, GFA, or distances not in the catalog.
- Layout / palette changes — design system stays as-is.

## Verification

Build + typecheck after edits. Spot-check Home, Residences, About, Contact in both EN and SQ.
