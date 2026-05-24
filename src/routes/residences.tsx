import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Car, Trees, Dumbbell, Shield, Wifi, Sun, ArrowRight } from "lucide-react";
import { SectionHero } from "@/components/SectionHero";
import residencesImg from "@/assets/residences-interior.jpg";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/residences")({
  head: () => ({
    meta: [
      { title: "Residences — Vinex Park" },
      { name: "description", content: "Modern apartments from studios to penthouses inside the Vinex Park complex." },
      { property: "og:title", content: "Residences at Vinex Park" },
    ],
    links: [{ rel: "canonical", href: "/residences" }],
  }),
  component: ResidencesPage,
});

type UnitType = "all" | "studio" | "1br" | "2br" | "3br" | "penthouse";

const units: { type: Exclude<UnitType, "all">; name: string; size: string; bedrooms: string; view: string }[] = [
  { type: "studio", name: "Studio · Plaza View", size: "42 m²", bedrooms: "Studio", view: "Plaza" },
  { type: "1br", name: "One Bedroom · Courtyard", size: "58 m²", bedrooms: "1 BR", view: "Courtyard" },
  { type: "1br", name: "One Bedroom · Skyline", size: "64 m²", bedrooms: "1 BR", view: "Skyline" },
  { type: "2br", name: "Two Bedroom · Park", size: "92 m²", bedrooms: "2 BR", view: "Park" },
  { type: "2br", name: "Two Bedroom · Plaza", size: "98 m²", bedrooms: "2 BR", view: "Plaza" },
  { type: "3br", name: "Three Bedroom · Garden", size: "138 m²", bedrooms: "3 BR", view: "Garden" },
  { type: "penthouse", name: "Penthouse · Sky Terrace", size: "210 m²", bedrooms: "3+ BR", view: "Panoramic" },
  { type: "penthouse", name: "Penthouse · North Wing", size: "245 m²", bedrooms: "4 BR", view: "Panoramic" },
];

const filters: { id: UnitType; label: string }[] = [
  { id: "all", label: "All units" },
  { id: "studio", label: "Studio" },
  { id: "1br", label: "1 BR" },
  { id: "2br", label: "2 BR" },
  { id: "3br", label: "3 BR" },
  { id: "penthouse", label: "Penthouse" },
];

const amenities = [
  { icon: Car, title: "Underground parking", text: "Two levels of secure resident parking." },
  { icon: Trees, title: "Green courtyards", text: "Landscaped private gardens on every block." },
  { icon: Dumbbell, title: "Fitness & spa", text: "On-site gym, pool and wellness suites." },
  { icon: Shield, title: "24/7 security", text: "Concierge and integrated access control." },
  { icon: Wifi, title: "Smart-home ready", text: "Fibre internet and smart-home prewiring." },
  { icon: Sun, title: "Sky terraces", text: "Shared rooftops with panoramic views." },
];

function ResidencesPage() {
  const { t } = useT();
  const [filter, setFilter] = useState<UnitType>("all");
  const list = useMemo(() => units.filter(u => filter === "all" || u.type === filter), [filter]);

  return (
    <>
      <SectionHero
        eyebrow={t("Residences")}
        title={t("A quieter life, in the heart of it all.")}
        subtitle={t("640 considered residences — from compact studios to sky-terraced penthouses — designed for how people actually live.")}
        image={residencesImg}
      />

      <section className="container-luxe py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t("Living at Vinex Park")}</div>
          <h2 className="mt-4 font-display text-5xl text-balance">{t("Designed around light, air and ease.")}</h2>
          <span className="gold-rule mt-6" />
        </div>
        <div className="lg:col-span-7 text-lg leading-relaxed text-foreground/80 space-y-5">
          <p>{t("Every apartment is oriented for daylight, with deep balconies and full-height windows framing either the central plaza, a private courtyard or the wider city skyline.")}</p>
          <p>{t("Interiors are finished in a warm, restrained palette — oak, stone, brushed metals — and engineered with high-performance acoustic and thermal insulation. Quiet, calm, made to last.")}</p>
        </div>
      </section>

      <section className="bg-secondary/40 py-24">
        <div className="container-luxe">
          <div className="eyebrow">{t("Unit explorer")}</div>
          <h2 className="mt-4 font-display text-5xl">{t("Find the right home.")}</h2>

          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-all ${
                  filter === f.id ? "bg-charcoal text-cream border-charcoal" : "border-border hover:border-gold hover:text-gold"
                }`}
              >
                {t(f.label)}
              </button>
            ))}
          </div>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((u) => (
              <article key={u.name} className="bg-card border border-border hover-lift">
                <div className="aspect-[4/3] bg-secondary relative overflow-hidden">
                  <svg viewBox="0 0 200 150" className="size-full">
                    <rect x="10" y="10" width="180" height="130" fill="none" stroke="oklch(0.20 0.012 60)" strokeWidth="2" />
                    <line x1="10" y1="70" x2="120" y2="70" stroke="oklch(0.20 0.012 60)" strokeWidth="1.5" />
                    <line x1="120" y1="10" x2="120" y2="140" stroke="oklch(0.20 0.012 60)" strokeWidth="1.5" />
                    <text x="65" y="45" textAnchor="middle" fontFamily="Outfit" fontSize="8" fill="oklch(0.45 0.015 65)">LIVING</text>
                    <text x="65" y="110" textAnchor="middle" fontFamily="Outfit" fontSize="8" fill="oklch(0.45 0.015 65)">BEDROOM</text>
                    <text x="160" y="80" textAnchor="middle" fontFamily="Outfit" fontSize="8" fill="oklch(0.45 0.015 65)">TERRACE</text>
                  </svg>
                </div>
                <div className="p-7">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-gold">{u.bedrooms} · {u.view}</div>
                  <h3 className="mt-3 font-display text-2xl">{u.name}</h3>
                  <div className="mt-4 flex items-center justify-between text-sm text-foreground/70">
                    <span>{u.size}</span>
                    <Link to="/contact" className="text-gold inline-flex items-center gap-1 hover:gap-2 transition-all">{t("Inquire")} <ArrowRight className="size-3.5" /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe py-28">
        <div className="eyebrow">{t("Amenities")}</div>
        <h2 className="mt-4 font-display text-5xl">{t("Every day, considered.")}</h2>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {amenities.map((a) => (
            <div key={a.title}>
              <a.icon className="size-6 text-gold" />
              <h3 className="mt-5 font-display text-2xl">{t(a.title)}</h3>
              <p className="mt-2 text-foreground/70">{t(a.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-cream py-24">
        <div className="container-luxe text-center">
          <div className="eyebrow text-gold">{t("Reserve")}</div>
          <h2 className="mt-4 font-display text-5xl max-w-2xl mx-auto text-balance">{t("Reserve your place at Vinex Park.")}</h2>
          <p className="mt-5 text-cream/75 max-w-xl mx-auto">{t("Early reservations have access to the best floors, orientations and pricing.")}</p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 bg-gold text-charcoal px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-gold-soft transition-all">
            {t("Book a private viewing")} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
