import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Events — Vinex Park" },
      { name: "description", content: "Updates and announcements from Vinex Park, Viti." },
      { property: "og:title", content: "Vinex Park — News & Events" },
      { property: "og:description", content: "Read project updates and catalog announcements from Vinex Park in Viti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/news" }],
  }),
  component: NewsPage,
});

const categories = ["All", "Project", "Catalog"] as const;
type Cat = typeof categories[number];

// TODO: real news. Catalog publication is the only confirmed entry.
const articles: { date: string; category: Exclude<Cat, "All">; title: string; excerpt: string }[] = [
  {
    date: "2026",
    category: "Catalog",
    title: "Vinex Park Catalog 2026 published",
    excerpt: "The 2026 catalog presents ten apartment types across two residential blocks, with the city park and shopping centre at the heart of the development.",
  },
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
        subtitle={t("Project updates and announcements — all in one place.")}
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
              <Link to="/contact" className="text-[11px] uppercase tracking-[0.18em] hover:text-stone-warm inline-flex items-center gap-1 justify-self-start md:justify-self-end">
                {t("Read")} <ArrowRight className="size-3" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
