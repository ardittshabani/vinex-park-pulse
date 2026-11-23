import { useState } from "react";
import { useT } from "@/lib/i18n";
import { getPlan } from "@/lib/floorplans";

/** Furnished / technical floor plan switcher plus the unit's position in its block. */
export function FloorPlans({ slug, name }: { slug: string; name: string }) {
  const { t } = useT();
  const furnished = getPlan(slug, "furnished");
  const technical = getPlan(slug, "technical");
  const position = getPlan(slug, "position");
  const [view, setView] = useState<"furnished" | "technical">("furnished");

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
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${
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
          <a
            href={current}
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-foreground/10 bg-white p-3 md:p-6"
            aria-label={`${t("Floor plan")} ${name}`}
          >
            <img
              src={current}
              alt={`${t("Floor plan")} — ${name}`}
              className="mx-auto max-h-[70vh] w-auto object-contain"
              loading="lazy"
            />
          </a>
        </div>
        {position && (
          <div className="lg:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.18em] text-foreground/60 mb-4">
              {t("Position in the block")}
            </div>
            <div className="border border-foreground/10 bg-white p-3">
              <img
                src={position}
                alt={`${t("Position in the block")} — ${name}`}
                className="w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
