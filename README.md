# Vinex Park

Marketing site for Vinex Park, a mixed-use development on Rr. Preshevës in Viti, Kosovo: residential blocks, a city park and a shopping centre (Qendra Tregtare). The site is bilingual (Albanian by default, English) and shows only confirmed facts about the project.

## Stack

- [TanStack Start](https://tanstack.com/start) (React, Vite, server-side rendering), deployed as a Cloudflare Worker (`wrangler.jsonc`, entry `src/server.ts`)
- Tailwind CSS v4 with Radix UI components (`src/components/ui`)
- Supabase for saving contact and contract requests (server-side only)
- An on-site assistant ("Pyet Vinex Park") at `src/routes/api/assistant.ts`, answering from the project facts in `src/lib/assistant/facts.ts`

## Getting started

```bash
bun install        # or npm install
bun run dev        # dev server; the URL is printed in the terminal
```

In some containers the dev server must bind to IPv4: `npx vite dev --host 127.0.0.1`.

Other scripts:

| Command                 | What it does                          |
| ----------------------- | ------------------------------------- |
| `bun run build`         | Production build                      |
| `bun run lint`          | ESLint (with Prettier rules)          |
| `bun run format`        | Prettier, whole repo                  |
| `npx tsc --noEmit -p .` | Type check                            |
| `npx vitest run`        | Unit tests (`*.test.ts` in `src/lib`) |

### Environment

Server functions need these variables (set in the hosting environment, never committed):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Without them, saving a form fails with an error that names the missing variables.

## Project layout

```
src/
  routes/          Pages (file-based routing): /, /residences, /residences/$slug, /park, /mall,
                   /infrastructure, /location, /gallery, /about, /contact, /contract, /news, /privacy
  components/      Page sections: BlockSelector (floor-plate picker), PlanStage (floor plan in
                   perspective), AerialApproach, UnitExplorer, chat/, hero/ (WebGL hero) …
  lib/
    units.ts       Apartment types per block (source: Vinex Park Katalogu 2026)
    penthouses.ts  Block 1 penthouses
    i18n.tsx       Every visible string, English key → Albanian translation
    block*-plate.ts  Floor-plate outlines (block 2 is generated, see below)
    floorplans.ts  Lookup for the plan images in src/assets/floorplans
    photos.gen.ts  Generated responsive photo sources
  assets/          Floor plans, photos, logo, video tour
scripts/           Generators for plates and photos
drizzle/, supabase/  Database schema and config
```

## Content rules

- **Facts only.** Prices, availability and anything not confirmed by Vinex or the catalogue are not shown. Missing data reads "On request" (price) or "To be confirmed" (e.g. Block 3 floors).
- **Every string in EN and SQ.** Wrap text in `t("English text")` and add the Albanian line to `src/lib/i18n.tsx`. Page titles are translated through the `TITLES_SQ` map in the same file.
- **Respect reduced motion.** Animations sit inside `@media (prefers-reduced-motion: no-preference)`; scripted smooth scrolling checks the same setting.
- **Tap targets of at least 44 px** on phones.

## Generated files

Edit the generator, not its output:

| Output                                         | Generator                                                              |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| `src/lib/block2-plate.ts`                      | `python3 scripts/block2-assemble.py > src/lib/block2-plate.ts`         |
| `src/lib/photos.gen.ts`, `src/assets/photos/*` | `node scripts/optimize-photos.mjs` (reads `src/assets/photo-sources/`) |

The Block 2 plate is assembled from the three Block 2 type plans; the stair position is inferred and should be confirmed against the architect's full floor plan.

## Contact form

General and leasing inquiries share a client-safe Zod schema (`src/lib/contact-schema.ts`) and are written by a server function (`src/lib/contact.functions.ts`) with server credentials only, so leads are never publicly readable. `/contact?unit=<slug>` prefills a price request for that apartment; `/contact?topic=viewing` prefills a viewing request.

## Contributing

Work on a branch and open a pull request against `main`. Do not commit secrets or `package-lock.json`.
