# Vinex Park catalog-driven improvements

## Approach
Extend the current site, preserving its typography, forest-green/champagne accents, logo, navigation, WhatsApp button and existing URLs. Use the uploaded 2026 catalog and your brief as the only factual authority. Keep every new interaction bilingual and phone-friendly.

## Phase 1 — Residences first
- Create one typed project data source with all ten supplied unit types, contact details, brochure, map and optional-feature flags.
- Record floors 1–9 for Block 1 only; Block 2 floors remain unknown. Correct contrary claims across Home, About, Residences, Location, footer and the assistant.
- Replace the unit table with cards, a Block 1/2 switch, bedroom filters and an area-range slider.
- Add an accessible unit-detail modal with 3D, technical and building-position tabs, image zoom/pan, specifications, unit-specific inquiry and WhatsApp actions.
- Compare up to three unit types side by side. Prices show “Price on request”; status and numeric prices appear only with verified data and enabled flags.
- Use clean plan placeholders initially, as requested. Keep replacement filenames `block-{n}-tipi-{n}-{3d|technical|key}.webp` under `/public/plans/`; the PDF already contains reference plans for all ten types.
- Test the exact catalog areas, Block 1/2 floor distinction, filtering, three-unit comparison limit and optional-data visibility.

## Phase 2 — Masterplan and lifestyle
- Add the aerial masterplan to Home and About with six keyboard-accessible hotspots: both blocks, city park, recreation courtyard, parking and shopping centre. Use catalog imagery and treat hotspot locations as illustrative, not a surveyed site plan.
- Reuse catalog renders for four amenities: park/recreation, parking/storage/bicycles, heat pumps/waste lifts and rooftop terrace.
- Give The Mall page its catalog-render cover and a leasing inquiry with business type and requested space size. Remove unsupported planning claims and tenant details.
- Add the four verified “Why Vinex Park” themes without inventing comparative statistics.

## Phase 3 — Inquiries and trust
- Reuse one form on Contact and in a modal, with required name/phone, optional email, interest, selected unit, preferred contact method, message and consent. Require a valid email when Email is the preferred method.
- Use Zod and the already-installed form tools, bilingual validation, real sending/failure/success states and WhatsApp follow-up.
- Extend the existing private saved-inquiry system rather than create a second disconnected store. Keep public submission insert-only through the validated server action, with no public reading or editing; preserve abuse protection and retry safety.
- Add all three tap-to-call contacts to Contact/footer and a mobile Call/WhatsApp/Request a visit bar without overlapping the floating WhatsApp button.
- Publish the supplied PDF as the catalog download. Preserve the requested `/downloads/Vinex-Park-Katalogu-2026.pdf` URL using a redirect to the stored document.
- Hide Watch video tour until a real video URL exists; do not label an animated still as video.
- Keep construction progress and nearby sections hidden until entries exist. Reuse News for dated progress when supplied.
- Add bilingual purchase/reservation/payment/visit FAQs that direct visitors to the team where policies are unknown.
- Email alerts to vinexshpk@gmail.com require your own verified sender domain. Saved inquiries continue working independently; check email setup and offer domain setup rather than falsely promise delivery.

## Phase 4 — Location, SEO and polish
- Centre Google Maps and directions on the supplied catalog address; retain the earlier supplied coordinates as reference, without inventing distances.
- Create bilingual Privacy and Terms drafts marked for your review; replace dead footer links and hide social icons without real URLs.
- Make language shareable in validated URL search state while retaining the existing language switch and saved preference. Supply unique English/Albanian route metadata, absolute canonical/hreflang URLs, Organization/Place structured data, sitemap and robots coverage.
- Remove incorrect root-level social preview images and relative image metadata; use page-matching absolute images only when available.
- Optimize catalog images to WebP, set dimensions, lazy-load below the fold, preload the homepage image and prevent shifting layouts.
- Check keyboard navigation, focus, mobile image readability, contrast, reduced motion and mobile/desktop layouts.
- Add optional analytics configuration and hooks for successful inquiries, WhatsApp, phone, catalog download and unit viewing; never send inquiry contents or personal details to analytics. Tracking stays inactive until a provider is configured and consent requirements are addressed.
- Measure available performance signals; Lighthouse 90+ is a target, not an untested guarantee.

## Technical details
- Keep TanStack Start/React/TypeScript and existing UI components; no new heavy libraries.
- Central project data feeds public pages and the assistant’s facts to prevent conflicting claims. Null values and feature flags govern optional content.
- Extend the existing private submission schema with a migration that preserves earlier inquiries. Keep privileged credentials server-only, and enforce all validation at the server boundary.
- Add focused logic tests alongside existing tests. Verify real inquiry submission/readback, remove test submissions, and check English/Albanian explorer, comparison, modal and mobile flows.

## Phase handoffs and missing content
After each phase, report what changed and what remains unknown. At completion provide a checklist for prices, availability, handover date, Block 2 floors, mall details, video URL, social links, nearby places/distances, construction updates, final plan images, sender domain, analytics configuration and review of legal drafts.

The supplied PDF covers the brochure and plan references; those do not need re-uploading to begin. No prices, availability, Block 2 floors, real video or sender domain will be fabricated.