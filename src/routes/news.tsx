import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useT } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Events — Vinex Park" },
      { name: "description", content: "Updates and announcements from Vinex Park, Viti." },
      { property: "og:title", content: "Vinex Park — News & Events" },
      {
        property: "og:description",
        content: "Read project updates and catalog announcements from Vinex Park in Viti.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/news` }],
  }),
  component: NewsPage,
});

type Category = "Project" | "Catalog";

// Newest first. Only confirmed facts: construction status as given by the Vinex team.
const articles: {
  date: string;
  category: Category;
  title: string;
  excerpt: string;
  link: { to: "/about" | "/residences"; label: string };
}[] = [
  {
    date: "December 2026",
    category: "Project",
    title: "Block 3 apartment types published",
    excerpt:
      "Seven apartment types for Block 3, from a 63.70 m² 1-bedroom to a 130.29 m² 3-bedroom, each with a furnished layout and a technical plan.",
    link: { to: "/residences", label: "See the apartment types" },
  },
  {
    date: "November 2026",
    category: "Project",
    title: "Construction update: November 2026",
    excerpt:
      "Block 1's structure is complete and finishing works inside and outside are under way. Block 2 is under construction, Block 3 is at foundation stage and Blocks 4–7 are planned.",
    link: { to: "/about", label: "See construction progress" },
  },
  {
    date: "2026",
    category: "Catalog",
    title: "Vinex Park Catalog 2026 published",
    excerpt:
      "The 2026 catalog presents ten apartment types in Block 1 and Block 2, with the city park and shopping centre at the heart of the development.",
    link: { to: "/residences", label: "See the apartment types" },
  },
];

function NewsPage() {
  const { t } = useT();

  return (
    <>
      <PageHero
        eyebrow={t("News & events")}
        title={t("What's happening at Vinex Park.")}
        subtitle={t("Project updates and announcements — all in one place.")}
      />

      <section className="container-luxe section-y">
        <div className="border-t border-foreground/20">
          {articles.map((a) => (
            <article
              key={a.title}
              className="grid grid-cols-1 md:grid-cols-[7rem_8rem_1fr_auto] gap-4 md:gap-8 py-7 border-b border-foreground/10 items-baseline"
            >
              <div className="mono-stat text-sm text-foreground/75">{t(a.date)}</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-stone-warm">
                {t(a.category)}
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold leading-snug">{t(a.title)}</h2>
                <p className="mt-2 text-foreground/70 text-[15px] leading-relaxed">
                  {t(a.excerpt)}
                </p>
              </div>
              <Link
                to={a.link.to}
                className="text-[11px] uppercase tracking-[0.18em] hover:text-stone-warm inline-flex items-center gap-1 justify-self-start md:justify-self-end"
              >
                {t(a.link.label)} <ArrowRight className="size-3" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
