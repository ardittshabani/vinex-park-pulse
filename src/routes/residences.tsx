import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ResidencesHero3D } from "@/components/ResidencesHero3D";
import { StatGrid } from "@/components/StatGrid";
import { Figure } from "@/components/Figure";
import rooftop from "@/assets/catalog/rooftop-terrace.jpg.asset.json";
import aerial from "@/assets/catalog/aerial-render.jpg.asset.json";
import facade from "@/assets/catalog/facade-vitia.jpg.asset.json";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/residences")({
  head: () => ({
    meta: [
      { title: "Residences — Vinex Park" },
      { name: "description", content: "Ten apartment types across two residential blocks at Vinex Park, Viti — from 61 m² 1-bedrooms to 137 m² 3-bedrooms." },
      { property: "og:title", content: "Residences at Vinex Park" },
      { property: "og:description", content: "Explore ten apartment types across two residential blocks at Vinex Park in Viti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/residences" }],
  }),
  component: ResidencesPage,
});

type UnitType = "all" | "1br" | "2br" | "3br";

// Source: Vinex Park Katalogu 2026 — floors 1–9 for every type
const units: { type: Exclude<UnitType, "all">; block: string; name: string; size: string; bedrooms: string; floors: string }[] = [
  { type: "3br", block: "Block 1", name: "Tipi 1", size: "120.18 m²", bedrooms: "3 BR", floors: "1 – 9" },
  { type: "3br", block: "Block 1", name: "Tipi 2", size: "137.10 m²", bedrooms: "3 BR", floors: "1 – 9" },
  { type: "2br", block: "Block 1", name: "Tipi 3", size: "87.77 m²",  bedrooms: "2 BR", floors: "1 – 9" },
  { type: "2br", block: "Block 1", name: "Tipi 4", size: "86.68 m²",  bedrooms: "2 BR", floors: "1 – 9" },
  { type: "1br", block: "Block 1", name: "Tipi 5", size: "61.51 m²",  bedrooms: "1 BR", floors: "1 – 9" },
  { type: "3br", block: "Block 1", name: "Tipi 6", size: "123.00 m²", bedrooms: "3 BR", floors: "1 – 9" },
  { type: "3br", block: "Block 1", name: "Tipi 7", size: "121.28 m²", bedrooms: "3 BR", floors: "1 – 9" },
  { type: "2br", block: "Block 2", name: "Tipi 1", size: "103.69 m²", bedrooms: "2 BR", floors: "1 – 9" },
  { type: "3br", block: "Block 2", name: "Tipi 2", size: "131.27 m²", bedrooms: "3 BR", floors: "1 – 9" },
  { type: "2br", block: "Block 2", name: "Tipi 3", size: "99.08 m²",  bedrooms: "2 BR", floors: "1 – 9" },
];

const filters: { id: UnitType; label: string }[] = [
  { id: "all", label: "All units" },
  { id: "1br", label: "1 BR" },
  { id: "2br", label: "2 BR" },
  { id: "3br", label: "3 BR" },
];

const amenities: { label: string; value: string }[] = [
  { label: "Individual heat pumps", value: "One per residence" },
  { label: "Waste lift",            value: "Every floor" },
  { label: "City park",             value: "Integrated on-site" },
  { label: "Shopping centre",       value: "Within the complex" },
  { label: "Residential blocks",    value: "2" },
  { label: "Floors",                value: "9" },
];

function ResidencesPage() {
  const { t } = useT();
  const [filter, setFilter] = useState<UnitType>("all");
  const list = useMemo(() => units.filter(u => filter === "all" || u.type === filter), [filter]);

  return (
    <>
      <ResidencesHero3D
        eyebrow={t("Residences")}
        title={t("A quieter life, in the heart of Viti.")}
        subtitle={t("Ten apartment types across two residential blocks — each plan available on every floor from 1 to 9.")}
        stats={[
          { value: "10", label: t("Unit types") },
          { value: "2", label: t("Blocks") },
          { value: "9", label: t("Floors") },
          { value: "61–137", label: t("Size (m²)") },
        ]}
      />

      <section className="container-luxe pt-12 md:pt-16">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Figure
            src={facade.url}
            alt={t("Façade of the residential blocks at Vinex Park")}
            eyebrow={t("Façade")}
            aspect="aspect-[4/5]"
          />
          <Figure
            src={rooftop.url}
            alt={t("Shared rooftop terrace at Vinex Park")}
            eyebrow={t("Rooftop terrace")}
            caption={t("A jeni gati për një stil të ri banimi?")}
            aspect="aspect-[4/5]"
          />
        </div>
      </section>


      <StatGrid
        eyebrow={t("Living at Vinex Park")}
        title={t("Designed around light, air and ease.")}
        body={<>
          <p>{t("Every plan runs across all nine floors, so every type is available with the orientation and view that suit you.")}</p>
          <p>{t("Each residence comes with its own heat pump, and every floor has a dedicated waste lift — small details that make daily life simpler.")}</p>
        </>}
        rows={[
          { label: t("Floors"), value: "1 – 9" },
          { label: t("Residential blocks"), value: "2" },
          { label: t("1-bedroom from"), value: "61.51", unit: "m²" },
          { label: t("2-bedroom range"), value: "86.68 – 103.69", unit: "m²" },
          { label: t("3-bedroom range"), value: "120.18 – 137.10", unit: "m²" },
          { label: t("Heating"), value: t("Individual heat pump") },
        ]}
      />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow">{t("Unit explorer")}</div>
              <h2 className="mt-4 text-4xl md:text-5xl">{t("Find the right home.")}</h2>
            </div>
            <div className="text-xs text-foreground/55 mono-stat">{list.length} {t("units shown")}</div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${
                  filter === f.id ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"
                }`}
              >
                {t(f.label)}
              </button>
            ))}
          </div>

          <div className="mt-10 border-t border-foreground/20">
            <div className="hidden md:grid grid-cols-[0.9fr_0.8fr_0.7fr_0.9fr_0.8fr_auto] gap-6 py-3 text-[10px] uppercase tracking-[0.18em] text-foreground/55 border-b border-foreground/15">
              <span>{t("Block")}</span>
              <span>{t("Type")}</span>
              <span>{t("Rooms")}</span>
              <span>{t("Area")}</span>
              <span>{t("Floors")}</span>
              <span />
            </div>
            {list.map((u, i) => (
              <div key={i} className="grid grid-cols-2 md:grid-cols-[0.9fr_0.8fr_0.7fr_0.9fr_0.8fr_auto] gap-4 md:gap-6 py-5 border-b border-foreground/10 items-baseline">
                <div className="col-span-2 md:col-span-1 text-sm text-foreground/70">{t(u.block)}</div>
                <div className="font-display font-medium">{u.name}</div>
                <div className="text-sm text-foreground/70">{u.bedrooms}</div>
                <div className="mono-stat text-sm">{u.size}</div>
                <div className="mono-stat text-sm text-foreground/70">{u.floors}</div>
                <Link to="/contact" className="text-[11px] uppercase tracking-[0.18em] text-stone-warm hover:text-foreground inline-flex items-center gap-1 justify-self-end">
                  {t("Inquire")} <ArrowRight className="size-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Amenities")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Every day, considered.")}</h2>
            <p className="mt-6 text-foreground/70 max-w-sm">{t("The conveniences built into the project from day one.")}</p>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-foreground/15">
              {amenities.map((a) => (
                <div key={a.label} className="spec-row">
                  <span className="text-foreground/80">{t(a.label)}</span>
                  <span className="mono-stat text-foreground/70 text-sm">{t(a.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe pb-4">
        <Figure
          src={aerial.url}
          alt={t("Street-level aerial of the Vinex Park residential blocks")}
          eyebrow={t("Block render")}
          caption={t("Green balconies wrap each residence, with the courtyard set inside the complex.")}
          aspect="aspect-[16/9]"
        />
      </section>


      <section className="border-t border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y text-center">
          <div className="eyebrow">{t("Reserve")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl mx-auto text-balance">{t("Reserve your place at Vinex Park.")}</h2>
          <p className="mt-5 text-foreground/70 max-w-xl mx-auto">{t("Speak with our team to arrange a viewing or request the full catalog.")}</p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
            {t("Book a private viewing")} <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
