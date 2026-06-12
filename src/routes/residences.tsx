import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ResidencesHero3D } from "@/components/ResidencesHero3D";
import { StatGrid } from "@/components/StatGrid";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/residences")({
  head: () => ({
    meta: [
      { title: "Residences — Vinex Park" },
      { name: "description", content: "640 modern apartments from studios to penthouses inside the Vinex Park complex." },
      { property: "og:title", content: "Residences at Vinex Park" },
    ],
    links: [{ rel: "canonical", href: "/residences" }],
  }),
  component: ResidencesPage,
});

type UnitType = "all" | "studio" | "1br" | "2br" | "3br" | "penthouse";

const units: { type: Exclude<UnitType, "all">; name: string; size: string; bedrooms: string; view: string; from: string }[] = [
  { type: "studio",    name: "Studio · Plaza View",      size: "42 m²",  bedrooms: "Studio", view: "Plaza",     from: "€78,000"  },
  { type: "1br",       name: "One Bedroom · Courtyard",  size: "58 m²",  bedrooms: "1 BR",   view: "Courtyard", from: "€112,000" },
  { type: "1br",       name: "One Bedroom · Skyline",    size: "64 m²",  bedrooms: "1 BR",   view: "Skyline",   from: "€124,000" },
  { type: "2br",       name: "Two Bedroom · Park",       size: "92 m²",  bedrooms: "2 BR",   view: "Park",      from: "€186,000" },
  { type: "2br",       name: "Two Bedroom · Plaza",      size: "98 m²",  bedrooms: "2 BR",   view: "Plaza",     from: "€198,000" },
  { type: "3br",       name: "Three Bedroom · Garden",   size: "138 m²", bedrooms: "3 BR",   view: "Garden",    from: "€278,000" },
  { type: "penthouse", name: "Penthouse · Sky Terrace",  size: "210 m²", bedrooms: "3+ BR",  view: "Panoramic", from: "€520,000" },
  { type: "penthouse", name: "Penthouse · North Wing",   size: "245 m²", bedrooms: "4 BR",   view: "Panoramic", from: "€595,000" },
];

const filters: { id: UnitType; label: string }[] = [
  { id: "all", label: "All units" },
  { id: "studio", label: "Studio" },
  { id: "1br", label: "1 BR" },
  { id: "2br", label: "2 BR" },
  { id: "3br", label: "3 BR" },
  { id: "penthouse", label: "Penthouse" },
];

const amenities: { label: string; value: string }[] = [
  { label: "Underground parking", value: "2 levels · 1,100 spaces" },
  { label: "Green courtyards",    value: "Landscaped, every block" },
  { label: "Fitness & spa",       value: "On-site gym, pool, sauna" },
  { label: "Security",            value: "24/7 concierge" },
  { label: "Smart-home",          value: "Fibre + prewiring" },
  { label: "Sky terraces",        value: "Shared rooftops" },
  { label: "EV charging",         value: "All parking levels" },
  { label: "Storage units",       value: "Optional, per apartment" },
];

function ResidencesPage() {
  const { t } = useT();
  const [filter, setFilter] = useState<UnitType>("all");
  const list = useMemo(() => units.filter(u => filter === "all" || u.type === filter), [filter]);

  return (
    <>
      <ResidencesHero3D
        eyebrow={t("Residences")}
        title={t("A quieter life, in the heart of it all.")}
        subtitle={t("640 considered residences — from compact studios to sky-terraced penthouses — designed for how people actually live.")}
        stats={[
          { value: "640", label: t("Residences") },
          { value: "42–245", label: t("Size (m²)") },
          { value: "12", label: t("Floors") },
          { value: "€78k+", label: t("From") },
        ]}
      />

      <StatGrid
        eyebrow={t("Living at Vinex Park")}
        title={t("Designed around light, air and ease.")}
        body={<>
          <p>{t("Every apartment is oriented for daylight, with deep balconies and full-height windows framing either the central plaza, a private courtyard or the wider city skyline.")}</p>
          <p>{t("Interiors are finished in a warm, restrained palette — oak, stone, brushed metals — and engineered with high-performance acoustic and thermal insulation.")}</p>
        </>}
        rows={[
          { label: t("Ceiling height"), value: "2.85", unit: "m" },
          { label: t("Balcony depth"), value: "1.8 – 2.4", unit: "m" },
          { label: t("Window-to-wall"), value: "40", unit: "%" },
          { label: t("Energy class"), value: "A" },
          { label: t("Acoustic rating"), value: "≥ 52", unit: "dB" },
          { label: t("Handover"), value: t("Turn-key") },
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
            <div className="hidden md:grid grid-cols-[1.2fr_0.7fr_0.8fr_0.8fr_0.8fr_auto] gap-6 py-3 text-[10px] uppercase tracking-[0.18em] text-foreground/55 border-b border-foreground/15">
              <span>{t("Apartment")}</span>
              <span>{t("Type")}</span>
              <span>{t("Size")}</span>
              <span>{t("Orientation")}</span>
              <span>{t("From")}</span>
              <span />
            </div>
            {list.map((u) => (
              <div key={u.name} className="grid grid-cols-2 md:grid-cols-[1.2fr_0.7fr_0.8fr_0.8fr_0.8fr_auto] gap-4 md:gap-6 py-5 border-b border-foreground/10 items-baseline">
                <div className="col-span-2 md:col-span-1 font-display font-medium">{u.name}</div>
                <div className="text-sm text-foreground/70">{u.bedrooms}</div>
                <div className="mono-stat text-sm">{u.size}</div>
                <div className="text-sm text-foreground/70">{u.view}</div>
                <div className="mono-stat">{u.from}</div>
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
            <p className="mt-6 text-foreground/70 max-w-sm">{t("A complete amenity stack on-site — nothing assumed, nothing missing.")}</p>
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

      <section className="border-t border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y text-center">
          <div className="eyebrow">{t("Reserve")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl mx-auto text-balance">{t("Reserve your place at Vinex Park.")}</h2>
          <p className="mt-5 text-foreground/70 max-w-xl mx-auto">{t("Early reservations have access to the best floors, orientations and pricing.")}</p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
            {t("Book a private viewing")} <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
