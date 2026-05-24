import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import { SectionHero } from "@/components/SectionHero";
import mallImg from "@/assets/mall-village.jpg";
import aboutImg from "@/assets/about-architecture.jpg";
import heroImg from "@/assets/hero-complex.jpg";
import residencesImg from "@/assets/residences-interior.jpg";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Events — Vinex Park" },
      { name: "description", content: "Construction updates, new tenants, events and announcements from Vinex Park." },
      { property: "og:title", content: "Vinex Park — News & Events" },
    ],
    links: [{ rel: "canonical", href: "/news" }],
  }),
  component: NewsPage,
});

const categories = ["All", "Construction", "Mall Events", "New Tenants", "Promotions"] as const;
type Cat = typeof categories[number];

const articles: { date: string; category: Exclude<Cat, "All">; title: string; excerpt: string; img: string }[] = [
  { date: "May 12, 2026", category: "Construction", title: "Phase II structural works completed ahead of schedule", excerpt: "Our teams finished the structural shell of Block B two weeks early, paving the way for façade installation in June.", img: aboutImg },
  { date: "Apr 28, 2026", category: "New Tenants", title: "First wave of flagship tenants confirmed for The Village", excerpt: "Twelve flagship brands have signed leases, anchoring our fashion and lifestyle promenade.", img: mallImg },
  { date: "Apr 02, 2026", category: "Construction", title: "Vinex Park breaks ground on central plaza and water feature", excerpt: "The signature plaza, designed as the social heart of the village, has officially entered construction.", img: heroImg },
  { date: "Mar 18, 2026", category: "Mall Events", title: "Spring Market preview weekend announced", excerpt: "A two-day showcase of local makers and food artisans will mark the soft opening of the south promenade.", img: mallImg },
  { date: "Feb 22, 2026", category: "Promotions", title: "Early-reservation pricing extended for residences", excerpt: "Founding residents continue to receive preferred pricing through the end of Q2.", img: residencesImg },
  { date: "Feb 04, 2026", category: "Construction", title: "Underground parking levels topped out", excerpt: "Both basement levels are now complete, with mechanical and ventilation systems entering installation.", img: aboutImg },
];

function NewsPage() {
  const { t } = useT();
  const [cat, setCat] = useState<Cat>("All");
  const list = articles.filter(a => cat === "All" || a.category === cat);

  return (
    <>
      <SectionHero
        eyebrow={t("News & events")}
        title={t("What's happening at Vinex Park.")}
        subtitle={t("Construction milestones, new tenants, community events and announcements — all in one place.")}
        image={mallImg}
      />

      <section className="container-luxe py-20">
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-all ${
                cat === c ? "bg-charcoal text-cream border-charcoal" : "border-border hover:border-gold hover:text-gold"
              }`}
            >
              {t(c)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((a) => (
            <article key={a.title} className="bg-card border border-border hover-lift overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={a.img} alt={t(a.title)} loading="lazy" className="size-full object-cover transition-transform duration-[1200ms] hover:scale-105" />
              </div>
              <div className="p-7">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-foreground/60"><Calendar className="size-3.5 text-gold" /> {a.date}</span>
                  <span className="text-gold uppercase tracking-[0.18em]">{t(a.category)}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-snug">{t(a.title)}</h3>
                <p className="mt-3 text-sm text-foreground/70">{t(a.excerpt)}</p>
                <Link to="/news" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/70 hover:text-gold">{t("Read article")} <ArrowRight className="size-3.5" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
