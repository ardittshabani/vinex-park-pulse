import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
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

const articles: { date: string; category: Exclude<Cat, "All">; title: string; excerpt: string }[] = [
  { date: "May 12, 2026", category: "Construction", title: "Phase II structural works completed ahead of schedule", excerpt: "Block B structural shell finished two weeks early, paving the way for façade installation in June." },
  { date: "Apr 28, 2026", category: "New Tenants", title: "First wave of flagship tenants confirmed for The Village", excerpt: "Twelve flagship brands have signed leases, anchoring our fashion and lifestyle promenade." },
  { date: "Apr 02, 2026", category: "Construction", title: "Vinex Park breaks ground on central plaza and water feature", excerpt: "The signature plaza, designed as the social heart of the village, has officially entered construction." },
  { date: "Mar 18, 2026", category: "Mall Events", title: "Spring Market preview weekend announced", excerpt: "A two-day showcase of local makers and food artisans will mark the soft opening of the south promenade." },
  { date: "Feb 22, 2026", category: "Promotions", title: "Early-reservation pricing extended for residences", excerpt: "Founding residents continue to receive preferred pricing through the end of Q2." },
  { date: "Feb 04, 2026", category: "Construction", title: "Underground parking levels topped out", excerpt: "Both basement levels are now complete, with mechanical and ventilation systems entering installation." },
];

function NewsPage() {
  const { t } = useT();
  const [cat, setCat] = useState<Cat>("All");
  const list = articles.filter(a => cat === "All" || a.category === cat);

  return (
    <>
      <PageHero
        eyebrow={t("News & events")}
        title={t("What's happening at Vinex Park.")}
        subtitle={t("Construction milestones, new tenants, community events and announcements — all in one place.")}
      />

      <section className="container-luxe section-y">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${
                cat === c ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"
              }`}
            >
              {t(c)}
            </button>
          ))}
        </div>

        <div className="border-t border-foreground/20">
          {list.map((a) => (
            <article key={a.title} className="grid grid-cols-1 md:grid-cols-[7rem_8rem_1fr_auto] gap-4 md:gap-8 py-7 border-b border-foreground/10 items-baseline">
              <div className="mono-stat text-sm text-foreground/60">{a.date}</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-stone-warm">{t(a.category)}</div>
              <div>
                <h3 className="font-display text-xl font-semibold leading-snug">{t(a.title)}</h3>
                <p className="mt-2 text-foreground/70 text-[15px] leading-relaxed">{t(a.excerpt)}</p>
              </div>
              <Link to="/news" className="text-[11px] uppercase tracking-[0.18em] hover:text-stone-warm inline-flex items-center gap-1 justify-self-start md:justify-self-end">
                {t("Read")} <ArrowRight className="size-3" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
