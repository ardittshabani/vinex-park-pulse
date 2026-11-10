# WhatsApp chat button

Add a floating WhatsApp button on every page so visitors can message the manager (+383 44 874 177) in one tap.

## What visitors see
- A round WhatsApp button fixed bottom-right on all pages (desktop and phone), in the site's warm premium style with a subtle pulse.
- Tapping it opens WhatsApp (app on phones, WhatsApp Web on desktop) with a ready message: "Hello, I'm interested in Vinex Park." / "Përshëndetje, jam i interesuar për Vinex Park." depending on the chosen language.
- A small tooltip label "Chat on WhatsApp" / "Na shkruani në WhatsApp".
- On the Contact page, the manager's number also gets a "WhatsApp" link.

## Technical details
- New `src/components/WhatsAppButton.tsx` using `https://wa.me/38344874177?text=...` (encoded, language-aware via `useT`).
- Mounted once in `src/routes/__root.tsx`; respects safe-area insets on phones.
- Translation keys added to `src/lib/i18n.tsx`.
- Colors via existing design tokens; no new packages, no backend.
