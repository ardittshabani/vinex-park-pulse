import { useState } from "react";
import { useT } from "@/lib/i18n";
import { getPlan } from "@/lib/floorplans";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";

/** Furnished / technical floor plan switcher plus the unit's position in its block. */
export function FloorPlans({ slug, name }: { slug: string; name: string }) {
  const { t } = useT();
  const furnished = getPlan(slug, "furnished");
  const technical = getPlan(slug, "technical");
  const position = getPlan(slug, "position");
  const [view, setView] = useState<"furnished" | "technical">("furnished");
  const [zoom, setZoom] = useState<{ src: string; label: string } | null>(null);

  if (!furnished && !technical) return null;
  const current = (view === "furnished" ? furnished : technical) ?? furnished ?? technical;
  const tabs = [
    { id: "furnished" as const, label: t("Furnished layout"), src: furnished },
    { id: "technical" as const, label: t("Technical plan"), src: technical },
  ].filter((x) => x.src);

  return (
    <section className="container-luxe pb-16">
      <div className="eyebrow">{t("Floor plan")}</div>
      <div className="mt-6 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          {tabs.length > 1 && (
            <div className="flex gap-2 mb-4" role="group" aria-label={t("Floor plan")}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  aria-pressed={view === tab.id}
                  className={`min-h-11 px-4 text-xs uppercase tracking-[0.18em] border transition-all ${
                    view === tab.id
                      ? "bg-foreground text-background border-foreground"
                      : "border-foreground/20 hover:border-foreground/60"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => current && setZoom({ src: current, label: `${t("Floor plan")} — ${name}` })}
            className="group relative block w-full border border-foreground/10 bg-white p-3 md:p-6 cursor-zoom-in"
            aria-label={`${t("Open full size")}: ${t("Floor plan")} ${name}`}
          >
            <Maximize2 aria-hidden className="absolute right-3 top-3 size-4 text-foreground/40 group-hover:text-foreground" />
            <img
              src={current}
              alt={`${t("Floor plan")} — ${name}`}
              className="mx-auto max-h-[70vh] w-auto object-contain"
              // The plan is the page's main image, so it loads straight away.
              fetchPriority="high"
            />
          </button>
        </div>
        {position && (
          <div className="lg:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.18em] text-foreground/75 mb-4">
              {t("Position in the block")}
            </div>
            <button
              type="button"
              onClick={() => setZoom({ src: position, label: `${t("Position in the block")} — ${name}` })}
              className="group relative block w-full border border-foreground/10 bg-white p-3 cursor-zoom-in"
              aria-label={`${t("Open full size")}: ${t("Position in the block")}`}
            >
              <Maximize2 aria-hidden className="absolute right-2 top-2 size-4 text-foreground/40 group-hover:text-foreground" />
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
          <DialogTitle className="text-sm font-normal text-foreground/70">{zoom?.label}</DialogTitle>
          {zoom && <img src={zoom.src} alt={zoom.label} className="mx-auto max-h-[80vh] w-auto object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
