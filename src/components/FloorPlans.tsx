import { useState } from "react";
import { useT } from "@/lib/i18n";
import { getPlan } from "@/lib/floorplans";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";
import { PlanStage } from "@/components/PlanStage";

/** The floor plan on its stage (perspective or flat, furnished or technical) plus the unit's position in its block. */
export function FloorPlans({ slug, name }: { slug: string; name: string }) {
  const { t } = useT();
  const furnished = getPlan(slug, "furnished");
  const technical = getPlan(slug, "technical");
  const position = getPlan(slug, "position");
  const [zoom, setZoom] = useState<{ src: string; label: string } | null>(null);

  if (!furnished && !technical) return null;

  return (
    <section className="container-luxe pb-16">
      <div className="eyebrow">{t("Floor plan")}</div>
      <div className="mt-6 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <PlanStage furnished={furnished} technical={technical} name={name} />
        </div>
        {position && (
          <div className="lg:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.18em] text-foreground/75 mb-4">
              {t("Position in the block")}
            </div>
            <button
              type="button"
              onClick={() =>
                setZoom({ src: position, label: `${t("Position in the block")} — ${name}` })
              }
              className="group relative block w-full border border-foreground/10 bg-white p-3 cursor-zoom-in"
              aria-label={`${t("Open full size")}: ${t("Position in the block")}`}
            >
              <Maximize2
                aria-hidden
                className="absolute right-2 top-2 size-4 text-foreground/40 group-hover:text-foreground"
              />
              <img
                src={position}
                alt={`${t("Position in the block")} — ${name}`}
                className="w-full object-contain"
                loading="lazy"
              />
            </button>
          </div>
        )}
      </div>
      <Dialog open={zoom !== null} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="max-w-6xl w-[95vw] bg-white p-4 md:p-8">
          {/* A <p>, not the default <h2>, which phones size as a section heading */}
          <DialogTitle asChild>
            <p className="text-sm leading-snug font-normal text-foreground/70">{zoom?.label}</p>
          </DialogTitle>
          {zoom && (
            <img
              src={zoom.src}
              alt={zoom.label}
              className="mx-auto max-h-[80vh] w-auto object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
