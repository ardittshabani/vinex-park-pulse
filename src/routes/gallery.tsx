import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";
import masterplan from "@/assets/catalog/masterplan.jpg.asset.json";
import aerial from "@/assets/catalog/aerial-render.jpg.asset.json";
import facade from "@/assets/catalog-photos/facade.webp";
import mall from "@/assets/catalog/qendra-tregtare.jpg.asset.json";
import cityPark from "@/assets/catalog-photos/city-park.webp";
import playground from "@/assets/catalog-photos/courtyard.webp";
import rooftop from "@/assets/catalog/rooftop-terrace.jpg.asset.json";
import parking from "@/assets/catalog-photos/parking.webp";
import park1 from "@/assets/catalog-photos/park-1.webp";
import park2 from "@/assets/catalog-photos/park-2.webp";
import park3 from "@/assets/catalog-photos/park-3.webp";
import wasteLift from "@/assets/catalog-photos/waste-lift.webp";
import heatPump from "@/assets/catalog-photos/heat-pump.webp";
import { SafeImage } from "@/components/SafeImage";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Vinex Park" },
      { name: "description", content: "Renders of Vinex Park in Viti: residences, city park, shopping centre and everyday comforts." },
      { property: "og:title", content: "Vinex Park — Gallery" },
      { property: "og:description", content: "Browse renders of the residences, city park and shopping centre at Vinex Park." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/gallery` }],
  }),
  component: GalleryPage,
});

const categories = ["All", "Project", "Park", "Shopping centre", "Comforts"] as const;
type Cat = (typeof categories)[number];

// Source: Vinex Park Katalogu 2026. Captions reuse the wording already used on the page for each image.
const photos: { src: string; alt: string; cat: Exclude<Cat, "All"> }[] = [
  { src: masterplan.url, alt: "Masterplan render showing Vinex Park's residences, park and shopping centre on a single site", cat: "Project" },
  { src: aerial.url, alt: "Street-level render of the Vinex Park residential blocks", cat: "Project" },
  { src: facade, alt: "The Vinex Park façade rising in the centre of Viti", cat: "Project" },
  { src: cityPark, alt: "Aerial view of the city park inside Vinex Park", cat: "Park" },
  { src: playground, alt: "Basketball court and playgrounds in the Vinex Park courtyard", cat: "Park" },
  { src: park1, alt: "City park at Vinex Park", cat: "Park" },
  { src: park2, alt: "Aerial view of the city park at Vinex Park", cat: "Park" },
  { src: park3, alt: "Seating area in the city park at Vinex Park", cat: "Park" },
  { src: rooftop.url, alt: "Rooftop terrace render at Vinex Park", cat: "Park" },
  { src: mall.url, alt: "Aerial render of Qendra Tregtare at Vinex Park", cat: "Shopping centre" },
  { src: parking, alt: "Car parking area with storage units at Vinex Park", cat: "Comforts" },
  { src: wasteLift, alt: "A waste lift on every floor", cat: "Comforts" },
  { src: heatPump, alt: "An individual heat pump for every residence", cat: "Comforts" },
];

function GalleryPage() {
  const { t } = useT();
  const [cat, setCat] = useState<Cat>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = photos.filter((p) => cat === "All" || p.cat === cat);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, list.length]);

  const current = open === null ? null : list[open];

  return (
    <>
      <PageHero
        eyebrow={t("Gallery")}
        title={t("See Vinex Park.")}
        subtitle={t("Renders of the residences, the city park and the shopping centre.")}
      />
      <section className="container-luxe section-y">
        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={t("Gallery")}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${
                cat === c ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"
              }`}
            >
              {t(c)}
            </button>
          ))}
        </div>
        <ul className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>li]:mb-4">
          {list.map((p, i) => (
            <li key={p.src} className="break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} className="group block w-full overflow-hidden bg-secondary text-left">
                <SafeImage
                  src={p.src}
                  alt={t(p.alt)}
                  className="w-full aspect-[4/3]"
                  imgClassName="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-6xl w-[95vw] p-0 overflow-hidden border-0 bg-espresso">
          <DialogTitle className="sr-only">{current ? t(current.alt) : t("Gallery")}</DialogTitle>
          <DialogDescription className="sr-only">{t("Use the arrow keys to move between images.")}</DialogDescription>
          {current && (
            <div className="relative">
              <img src={current.src} alt={t(current.alt)} className="w-full max-h-[80vh] object-contain" />
              <div className="px-5 py-4 text-cream/85 text-sm">{t(current.alt)}</div>
              {list.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={t("Previous image")}
                    onClick={() => setOpen((open! - 1 + list.length) % list.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center size-10 rounded-full bg-espresso/70 text-cream hover:bg-espresso"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={t("Next image")}
                    onClick={() => setOpen((open! + 1) % list.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center size-10 rounded-full bg-espresso/70 text-cream hover:bg-espresso"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
