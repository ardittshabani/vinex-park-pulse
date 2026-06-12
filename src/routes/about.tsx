import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vinex Park" },
      { name: "description", content: "The vision, the developer, and the timeline behind Vinex Park." },
      { property: "og:title", content: "About Vinex Park" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const milestones = [
  { year: "2023", title: "Vision & masterplan", text: "Concept approved, master architects selected." },
  { year: "2024", title: "Groundbreaking", text: "Site preparation and Phase I foundations." },
  { year: "2025", title: "Phase I rising", text: "Residential cores and mall structure complete." },
  { year: "2026", title: "The Village opens", text: "First retail tenants and residences delivered." },
];

const differentiators = [
  { title: "Integrated village concept", text: "640 residences, an open-air village mall, dining and lifestyle services — all in one walkable neighbourhood, not isolated towers or standalone retail." },
  { title: "Human-scale design", text: "Courtyards, a central plaza and pedestrian streets create genuine community life instead of anonymous high-rise corridors." },
  { title: "Proven developer pedigree", text: "Built by Vinex, one of Kosovo's most established construction groups with three decades of delivery." },
  { title: "Considered interiors", text: "Warm, restrained palette of oak, stone and brushed metals with high-performance acoustic and thermal insulation." },
  { title: "Full amenity stack on-site", text: "Underground parking, gym, spa, pool, 24/7 concierge, smart-home prewiring, sky terraces and landscaped courtyards." },
  { title: "Location, designed in", text: "Daily retail, services and transit literally at your doorstep — a short walk, not a long drive." },
];

function AboutPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("About the project")}
        title={t("Built with intention. Designed for life.")}
        subtitle={t("A long-term vision by Vinex — a developer rooted in Kosovo, building for the next generation of urban living.")}
        stats={[
          { value: "30+", label: t("Years of Vinex") },
          { value: "6.5 ha", label: t("Plot area") },
          { value: "Q4 2026", label: t("Delivery") },
        ]}
      />

      <StatGrid
        eyebrow={t("Our story")}
        title={t("A village, reimagined for the modern city.")}
        body={<>
          <p>{t("Vinex Park was born from a simple question: what if the warmth of an old village square could meet the comfort, design and quality of a contemporary city development?")}</p>
          <p>{t("Developed by Vinex — one of Kosovo's most respected construction groups — the project draws on three decades of building experience and a long-standing belief that good buildings make better communities.")}</p>
        </>}
        rows={[
          { label: t("Developer"), value: "Vinex Group" },
          { label: t("Architecture"), value: "In-house + international" },
          { label: t("Construction"), value: t("Concrete frame, dry-clad façades") },
          { label: t("Phases"), value: "II" },
          { label: t("Total investment"), value: "€95M+" },
        ]}
      />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="eyebrow">{t("Why Vinex Park")}</div>
              <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("What sets us apart from other developments.")}</h2>
              <p className="mt-6 text-foreground/70 max-w-sm">{t("Six commitments that show up in every floor plan, every façade detail, every public space.")}</p>
            </div>
            <div className="lg:col-span-7">
              <div className="border-t border-foreground/20">
                {differentiators.map((d, i) => (
                  <div key={d.title} className="grid grid-cols-[auto_1fr] gap-6 py-6 border-b border-foreground/10">
                    <span className="mono-stat text-foreground/40 text-sm pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{t(d.title)}</h3>
                      <p className="mt-2 text-foreground/70 text-[15px] leading-relaxed">{t(d.text)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Timeline")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("From vision to village.")}</h2>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-foreground/20">
              {milestones.map((m) => (
                <div key={m.year} className="grid grid-cols-[6rem_1fr] gap-6 py-6 border-b border-foreground/10">
                  <span className="mono-stat text-stone-warm font-semibold">{m.year}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{t(m.title)}</h3>
                    <p className="mt-1 text-foreground/70 text-sm">{t(m.text)}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-stone-warm">
              {t("Speak with the team")} <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
