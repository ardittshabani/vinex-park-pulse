import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";
import masterplan from "@/assets/catalog/masterplan.jpg.asset.json";
import aerial from "@/assets/catalog/aerial-render.jpg.asset.json";
import { photos as prepared } from "@/lib/photos.gen";
import { isPhoto, type Photo } from "@/lib/photo";
import mall from "@/assets/catalog/qendra-tregtare.jpg.asset.json";
import rooftop from "@/assets/catalog/rooftop-terrace.jpg.asset.json";
import park2 from "@/assets/catalog-photos/park-2.webp";
import park3 from "@/assets/catalog-photos/park-3.webp";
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

const categories = ["All", "Project", "Park", "Shopping centre"] as const;
type Cat = (typeof categories)[number];

// Source: Vinex Park Katalogu 2026. A short, curated set: one photo per view, no near-duplicates.
// Equipment photos (heat pump, waste lift) live on the Infrastructure page.
const photos: { src: string | Photo; alt: string; cat: Exclude<Cat, "All">; position?: string }[] = [
  { src: masterplan.url, alt: "Masterplan render showing Vinex Park's residences, park and shopping centre on a single site", cat: "Project" },
  { src: aerial.url, alt: "Street-level render of the Vinex Park residential blocks", cat: "Project" },
  { src: prepared.facade, alt: "The Vinex Park façade rising in the centre of Viti", cat: "Project", position: "object-[center_35%]" },
  { src: mall.url, alt: "Aerial render of Qendra Tregtare at Vinex Park", cat: "Shopping centre" },
  { src: prepared.cityPark, alt: "Aerial view of the city park inside Vinex Park", cat: "Park" },
  { src: prepared.park1, alt: "City park at Vinex Park", cat: "Park" },
  { src: prepared.courtyard, alt: "Basketball court and playgrounds in the Vinex Park courtyard", cat: "Park" },
  { src: rooftop.url, alt: "Rooftop terrace render at Vinex Park", cat: "Park" },
];

const key = (src: string | Photo) => (isPhoto(src) ? src.src : src);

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
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {list.map((p, i) => (
            <li key={key(p.src)}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={t(p.alt)}
                className="relative block w-full aspect-[4/3] overflow-hidden bg-secondary"
              >
                <SafeImage
                  src={p.src}
                  alt=""
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  // The first row is on screen at load: fetch it right away.
                  loading={i < 4 ? "eager" : "lazy"}
                  fetchPriority={i < 2 ? "high" : undefined}
                  className="absolute inset-0"
                  imgClassName={`absolute inset-0 size-full object-cover ${p.position ?? "object-center"}`}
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
              <SafeImage
                src={current.src}
                alt={t(current.alt)}
                loading="eager"
                sizes="95vw"
                className="w-full aspect-[4/3]"
                imgClassName="w-full max-h-[80vh] object-contain"
              />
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
