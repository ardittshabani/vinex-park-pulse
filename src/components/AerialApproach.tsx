import { ArrowDown } from "lucide-react";
import { useT } from "@/lib/i18n";

/*
 * The approach from above: a full-width render of the blocks that moves closer as the section
 * scrolls through the screen, then hands over to the floor-plate picker below. Scrolling is never
 * taken over: the zoom follows the page's own scroll (CSS scroll-driven animation). Browsers
 * without it, and visitors who ask for reduced motion, see the still render.
 */
const CSS = `
/* overflow: clip, not hidden: a hidden section would be its own scroller and freeze the timeline */
.aa { view-timeline-name: --aa; }
.aa-img { transform-origin: 50% 55%; }
@supports (view-timeline-name: --aa) {
  @media (prefers-reduced-motion: no-preference) {
    .aa-img {
      animation: aa-zoom linear both;
      animation-timeline: --aa;
      animation-range: entry 0% exit 100%;
    }
    .aa-copy {
      animation: aa-copy linear both;
      animation-timeline: --aa;
      animation-range: entry 30% cover 55%;
    }
  }
}
@keyframes aa-zoom { from { transform: scale(1.02); } to { transform: scale(1.4); } }
@keyframes aa-copy { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
`;

export function AerialApproach({ src }: { src: string }) {
  const { t } = useT();
  return (
    <section className="aa relative isolate overflow-clip dark-band" aria-labelledby="aa-title">
      <style>{CSS}</style>
      <img
        src={src}
        alt={t("Street-level aerial of the Vinex Park residential blocks")}
        className="aa-img absolute inset-0 -z-10 size-full object-cover"
        loading="lazy"
        decoding="async"
      />
      {/* Shade so the text stays readable over the render */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/35 to-espresso/10"
      />
      <div className="container-luxe flex min-h-[80svh] flex-col justify-end py-14 md:min-h-[92svh] md:py-20">
        <div className="aa-copy max-w-xl">
          <div className="eyebrow">{t("Block render")}</div>
          <h2 id="aa-title" className="mt-4 text-4xl md:text-6xl text-balance">
            {t("From the whole complex to your home.")}
          </h2>
          <p className="mt-5 text-cream/85">
            {t("Green balconies wrap each residence, with the courtyard set inside the complex.")}
          </p>
          <a
            href="#choose-apartment"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-cream hover:text-gold"
          >
            {t("Choose your apartment")} <ArrowDown className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
