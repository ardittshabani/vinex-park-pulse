## Goal

Refresh the whole site with a warmer, more premium feel, a polished homepage, a better phone experience and subtle motion. All content, catalog photos and page structure stay as they are.

## Visual direction: warm premium

- Palette: keep the forest green as the main colour. Add warm tones: an ivory/sand background, a soft brass accent for hairlines, eyebrows and highlights, and a deep espresso-green for dark sections.
- Typography: Urbanist stays for body text. Headings switch to an elegant serif display font (Cormorant or Fraunces), with larger sizes and tighter line spacing.
- Texture: a faint paper-grain overlay, softer rounded corners on images, and gentle warm shadows on cards.
- Dark band sections: one or two full-width deep-green sections with ivory text (on the homepage and the Mall page) to give the pages more rhythm.

## Homepage polish

- Hero: full-bleed masterplan photo behind the headline with a warm gradient so the text stays readable. Stats sit in a glass-style strip.
- Scrolling brand marquee: "Banesa · Parku · Qendra Tregtare".
- Unit mix shown as elegant cards on phones and as a table on desktop.
- Large photo-led blocks for the park and sustainability sections, plus a dark contact band at the end.

## Mobile experience

- Header: smaller logo, a clear menu button, and a full-screen menu with large links and the language switch.
- Smaller heading sizes, tighter vertical spacing, full-width buttons.
- Tables (unit mix, specs) stack into readable rows with no sideways scrolling.
- Footer collapses into tidy sections.

## Motion and interactions

- Sections and images fade up as you scroll into them (done with IntersectionObserver).
- Images zoom in slowly on hover, buttons get an arrow slide and links an underline sweep.
- The header turns into a blurred background once you scroll.
- All motion is turned off for people who have "reduce motion" switched on.

## Whole-site consistency

The same hero, eyebrow, card and button treatments are applied to About, Residences, Location, Mall, Contact and News, so every page matches the new homepage.

## Technical details

- `src/styles.css`: new oklch tokens (sand, brass, espresso), plus `grain`, `reveal-on-scroll`, `img-zoom`, `link-sweep` and `marquee` utilities.
- `src/routes/__root.tsx`: load the serif font with a link tag.
- New `useReveal` hook and a `Reveal` wrapper. Update `PageHero`, `Figure`, `StatGrid`, `SiteHeader` (scroll state, mobile sheet) and `SiteFooter`.
- Update the route files to use the new components. No changes to content or i18n keys beyond any new marquee strings.

## Verification

Build check, plus Playwright screenshots at 393px and 1280px wide of the Home, Residences and Contact pages.
