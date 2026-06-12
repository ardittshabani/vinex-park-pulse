import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/mall")({
  head: () => ({
    meta: [
      { title: "The Village Mall — Vinex Park" },
      { name: "description", content: "An open-air shopping village with fashion, dining, services and entertainment." },
      { property: "og:title", content: "The Village Mall at Vinex Park" },
    ],
    links: [{ rel: "canonical", href: "/mall" }],
  }),
  component: MallPage,
});

const categories = [
  { id: "all", label: "All" },
  { id: "shopping", label: "Shopping" },
  { id: "food", label: "Food & Drinks" },
  { id: "services", label: "Services" },
  { id: "entertainment", label: "Entertainment" },
] as const;

type Cat = typeof categories[number]["id"];

const stores: { name: string; category: Exclude<Cat, "all">; tagline: string }[] = [
  { name: "Maison Lior", category: "shopping", tagline: "Contemporary fashion" },
  { name: "Atelier Nord", category: "shopping", tagline: "Concept lifestyle" },
  { name: "Olive & Stone", category: "food", tagline: "Mediterranean kitchen" },
  { name: "Roast Lab", category: "food", tagline: "Specialty coffee" },
  { name: "Casa Brava", category: "food", tagline: "Wood-fired pizzeria" },
  { name: "Lumen Spa", category: "services", tagline: "Wellness & beauty" },
  { name: "Vinex Clinic", category: "services", tagline: "Family healthcare" },
  { name: "North Bank", category: "services", tagline: "Personal banking" },
  { name: "CinemaVerse", category: "entertainment", tagline: "8-screen boutique cinema" },
  { name: "Playground Kids", category: "entertainment", tagline: "Indoor family park" },
  { name: "Forma Athletica", category: "shopping", tagline: "Performance sportswear" },
  { name: "La Patisserie", category: "food", tagline: "French pastries" },
];

function MallPage() {
  const { t } = useT();
  const [active, setActive] = useState<Cat>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => stores.filter(s =>
    (active === "all" || s.category === active) &&
    (query === "" || s.name.toLowerCase().includes(query.toLowerCase()) || s.tagline.toLowerCase().includes(query.toLowerCase()))
  ), [active, query]);

  return (
    <>
      <PageHero
        eyebrow={t("The Village Mall")}
        title={t("Where the city slows down.")}
        subtitle={t("An open-air promenade of fashion, dining, services and entertainment — a destination, not just a stop.")}
        stats={[
          { value: "42,000 m²", label: t("Retail GLA") },
          { value: "180+", label: t("Stores & Venues") },
          { value: "38", label: t("Restaurants") },
          { value: "1,100", label: t("Parking spaces") },
        ]}
      />

      <StatGrid
        eyebrow={t("The mall in numbers")}
        title={t("A village-scale retail destination.")}
        body={<p>{t("Open-air streets and a central plaza, anchored by a boutique cinema, wellness, fashion and dining — designed for evenings as much as weekends.")}</p>}
        rows={[
          { label: t("Total retail GLA"), value: "42,000", unit: "m²" },
          { label: t("Unit sizes"), value: "40 – 2,000", unit: "m²" },
          { label: t("Anchor tenants"), value: "12" },
          { label: t("Restaurants & cafés"), value: "38" },
          { label: t("Cinema screens"), value: "8" },
          { label: t("Opening"), value: "Q4 2026" },
        ]}
      />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow">{t("Store directory")}</div>
              <h2 className="mt-4 text-4xl md:text-5xl">{t("Who you'll find.")}</h2>
            </div>
            <div className="relative">
              <Search className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Search stores")}
                maxLength={60}
                className="w-72 max-w-full pl-10 pr-4 py-2.5 bg-background border border-foreground/20 focus:outline-none focus:border-foreground transition-colors text-sm"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${
                  active === c.id ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"
                }`}
              >
                {t(c.label)}
              </button>
            ))}
          </div>

          <div className="mt-10 border-t border-foreground/20">
            {filtered.map((s) => (
              <div key={s.name} className="grid grid-cols-[1fr_auto] md:grid-cols-[1.4fr_1.6fr_auto] gap-4 md:gap-6 py-5 border-b border-foreground/10 items-baseline">
                <div className="font-display text-lg font-semibold">{s.name}</div>
                <div className="text-sm text-foreground/70 hidden md:block">{s.tagline}</div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-stone-warm">{t(s.category)}</div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="py-12 text-center text-foreground/60">{t("No stores match your search.")}</div>
            )}
          </div>
        </div>
      </section>

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10 items-end border-t border-foreground/15 pt-16">
          <div className="lg:col-span-7">
            <div className="eyebrow">{t("Leasing")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance max-w-2xl">{t("Bring your brand to The Village.")}</h2>
            <p className="mt-5 text-foreground/70 max-w-xl">{t("Prime retail units from 40m² to 2,000m² are now available.")}</p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
              {t("Request a leasing pack")} <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
