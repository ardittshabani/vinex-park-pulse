import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ShoppingBag, UtensilsCrossed, Sparkles, Film, ArrowRight } from "lucide-react";
import { SectionHero } from "@/components/SectionHero";
import mallImg from "@/assets/mall-village.jpg";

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
  { id: "all", label: "All", icon: ShoppingBag },
  { id: "shopping", label: "Shopping", icon: ShoppingBag },
  { id: "food", label: "Food & Drinks", icon: UtensilsCrossed },
  { id: "services", label: "Services", icon: Sparkles },
  { id: "entertainment", label: "Entertainment", icon: Film },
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
  const [active, setActive] = useState<Cat>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return stores.filter(s =>
      (active === "all" || s.category === active) &&
      (query === "" || s.name.toLowerCase().includes(query.toLowerCase()) || s.tagline.toLowerCase().includes(query.toLowerCase()))
    );
  }, [active, query]);

  return (
    <>
      <SectionHero
        eyebrow="The Village Mall"
        title="Where the city slows down."
        subtitle="An open-air promenade of fashion, dining, services and entertainment — a destination, not just a stop."
        image={mallImg}
      />

      {/* Departments */}
      <section className="container-luxe py-24">
        <div className="eyebrow">Departments</div>
        <h2 className="mt-4 font-display text-5xl">Everything, walkable.</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.filter(c => c.id !== "all").map((c) => (
            <button
              key={c.id}
              onClick={() => { setActive(c.id); document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" }); }}
              className="text-left bg-card p-8 hover-lift border border-border"
            >
              <c.icon className="size-7 text-gold" />
              <h3 className="mt-6 font-display text-2xl">{c.label}</h3>
              <p className="mt-2 text-sm text-foreground/65">Explore {c.label.toLowerCase()} across The Village.</p>
              <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">View <ArrowRight className="size-3.5" /></div>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive map */}
      <section className="bg-secondary/40 py-24">
        <div className="container-luxe">
          <div className="eyebrow">Mall map</div>
          <h2 className="mt-4 font-display text-5xl">Find your way.</h2>
          <p className="mt-4 max-w-xl text-foreground/70">An overview of the central plaza, north and south promenades, and anchor venues.</p>

          <div className="mt-12 bg-card p-6 border border-border">
            <svg viewBox="0 0 800 400" className="w-full h-auto" role="img" aria-label="Vinex Park mall map">
              <rect x="0" y="0" width="800" height="400" fill="oklch(0.94 0.01 75)" />
              {/* North promenade */}
              <rect x="60" y="60" width="680" height="70" fill="oklch(0.88 0.012 75)" />
              <text x="400" y="100" textAnchor="middle" fontFamily="Outfit" fontSize="13" fill="oklch(0.30 0.012 60)">North Promenade · Shopping</text>
              {/* Plaza */}
              <circle cx="400" cy="200" r="55" fill="oklch(0.82 0.08 80)" />
              <text x="400" y="205" textAnchor="middle" fontFamily="Cormorant Garamond" fontSize="18" fill="oklch(0.20 0.012 60)">Central Plaza</text>
              {/* South promenade */}
              <rect x="60" y="270" width="680" height="70" fill="oklch(0.88 0.012 75)" />
              <text x="400" y="310" textAnchor="middle" fontFamily="Outfit" fontSize="13" fill="oklch(0.30 0.012 60)">South Promenade · Dining</text>
              {/* Anchors */}
              <rect x="60" y="140" width="120" height="120" fill="oklch(0.78 0.012 75)" />
              <text x="120" y="205" textAnchor="middle" fontFamily="Outfit" fontSize="12" fill="oklch(0.20 0.012 60)">Cinema</text>
              <rect x="620" y="140" width="120" height="120" fill="oklch(0.78 0.012 75)" />
              <text x="680" y="205" textAnchor="middle" fontFamily="Outfit" fontSize="12" fill="oklch(0.20 0.012 60)">Wellness</text>
              {/* Hotspots */}
              {[
                { x: 180, y: 95, label: "Maison Lior" },
                { x: 520, y: 95, label: "Forma" },
                { x: 240, y: 305, label: "Olive & Stone" },
                { x: 560, y: 305, label: "Casa Brava" },
              ].map((h) => (
                <g key={h.label} className="cursor-pointer">
                  <circle cx={h.x} cy={h.y} r="6" fill="oklch(0.72 0.13 75)">
                    <animate attributeName="r" values="6;9;6" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <title>{h.label}</title>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Directory */}
      <section id="directory" className="container-luxe py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <div className="eyebrow">Store directory</div>
            <h2 className="mt-4 font-display text-5xl">Who you'll find.</h2>
          </div>
          <div className="relative">
            <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stores"
              maxLength={60}
              className="w-72 max-w-full pl-11 pr-4 py-3 bg-card border border-border focus:outline-none focus:border-gold transition-colors text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-all ${
                active === c.id
                  ? "bg-charcoal text-cream border-charcoal"
                  : "border-border hover:border-gold hover:text-gold"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {filtered.map((s) => (
            <div key={s.name} className="bg-card p-8 hover:bg-secondary/50 transition-colors">
              <div className="text-[10px] uppercase tracking-[0.22em] text-gold">{s.category}</div>
              <h3 className="mt-3 font-display text-2xl">{s.name}</h3>
              <p className="mt-1 text-sm text-foreground/65">{s.tagline}</p>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="bg-card p-12 col-span-full text-center text-foreground/60">No stores match your search.</div>
          )}
        </div>
      </section>

      {/* Leasing CTA */}
      <section className="bg-charcoal text-cream">
        <div className="container-luxe py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow text-gold">Leasing</div>
            <h2 className="mt-4 font-display text-5xl text-balance">Bring your brand to The Village.</h2>
            <p className="mt-5 text-cream/75 max-w-xl">Prime retail units from 40m² to 2,000m² are now available. Speak with our leasing team for a tailored proposal.</p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-charcoal px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-soft transition-all">
              Request a leasing pack <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
