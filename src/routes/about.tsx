import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { FACADE } from "@/components/hero/presets";
import { StatGrid } from "@/components/StatGrid";
import { photos } from "@/lib/photos.gen";
import { useT } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vinex Park" },
      {
        name: "description",
        content:
          "Vinex sh.p.k. — the developer behind Vinex Park: sustainable construction, modern design, in harmony with nature.",
      },
      { property: "og:title", content: "About Vinex Park" },
      {
        property: "og:description",
        content:
          "Vinex sh.p.k. — sustainable construction and modern design at Vinex Park in Viti.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
  }),
  component: AboutPage,
});

// Construction status supplied by the Vinex team, November 2026. Update the date line with any change.
const progress = [
  { block: "Block 1", status: "Structure complete; finishing works inside and outside under way" },
  { block: "Block 2", status: "Under construction" },
  { block: "Block 3", status: "Foundation stage" },
  { block: "Blocks 4–7", status: "Planned" },
];

const differentiators = [
  {
    title: "Individual heat pumps",
    text: "Every residence is equipped with its own heat pump for efficient, independent heating and cooling.",
  },
  {
    title: "Waste lift on every floor",
    text: "A dedicated waste lift on each floor — a small detail that makes daily life noticeably easier.",
  },
  {
    title: "Integrated city park",
    text: "The Parku i Qytetit sits at the centre of the development, not at its edge — a public green heart for Viti.",
  },
  {
    title: "Shopping centre on-site",
    text: "A shopping centre is built into the complex, so daily needs are minutes from your door.",
  },
  {
    title: "7-block masterplan",
    text: "7 residential blocks planned. Block 1 and Block 2 have nine floors each, and Blocks 1 to 3 offer 17 apartment types from 61 to 137 m².",
  },
  {
    title: "Built by Vinex sh.p.k.",
    text: "Delivered by an experienced Kosovar construction group with a long-standing focus on quality and durability.",
  },
];

function AboutPage() {
  const { t } = useT();
  return (
    <>
      <CinematicHero
        title={t("The team behind Vinex Park.")}
        subtitle={t(
          "A long-term vision by Vinex sh.p.k. — a Kosovar developer building modern, sustainable spaces in harmony with the landscape.",
        )}
        location={t("Viti, Kosovo")}
        photo={photos.facade}
        preset={FACADE}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/residences" className="btn-solid sm:w-auto">
            {t("Browse residences")} <ArrowRight className="size-3.5" />
          </Link>
          <Link to="/contact" className="btn-ghost sm:w-auto text-cream">
            {t("Speak with the team")}
          </Link>
        </div>
      </CinematicHero>

      <StatGrid
        eyebrow={t("About Vinex")}
        title={t("Sustainable construction, modern design.")}
        body={
          <>
            <p>
              {t(
                "At Vinex Park we take pride in delivering exceptional, sustainable construction. With many years of experience in the industry, we specialise in high-quality, innovative buildings that meet our clients' needs and the demands of modern design.",
              )}
            </p>
            <p>
              {t(
                "Our team of architects, engineers and skilled construction professionals works closely with every client to make sure each project is delivered on time, on budget and to the highest standards of quality — whether commercial, residential or industrial.",
              )}
            </p>
            <p>
              {t(
                "From the initial design phase through to final construction, we focus on personalised service, advanced technologies and sustainable building practices, so our projects stand the test of time. At Vinex, we don't just build buildings — we create spaces that inspire and support communities and businesses in harmony with nature.",
              )}
            </p>
          </>
        }
        rows={[
          { label: t("Developer"), value: "Vinex sh.p.k." },
          { label: t("Project"), value: "Vinex Park" },
          { label: t("Location"), value: "Viti, Kosovo" },
          { label: t("Catalog"), value: "2026" },
        ]}
      />

      <section className="container-luxe pb-16 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Construction progress")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">
              {t("Where each block stands.")}
            </h2>
            <p className="mt-6 text-sm text-foreground/75">{t("Status as of November 2026")}</p>
          </div>
          <dl className="lg:col-span-7 border-t border-foreground/20">
            {progress.map((r) => (
              <div
                key={r.block}
                className="grid grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr] gap-4 py-4 border-b border-foreground/10"
              >
                <dt className="font-display text-lg font-semibold">{t(r.block)}</dt>
                <dd className="text-[15px] leading-relaxed text-foreground/75">{t(r.status)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="eyebrow">{t("Why Vinex Park")}</div>
              <h2 className="mt-4 text-4xl md:text-5xl text-balance">
                {t("What sets the project apart.")}
              </h2>
              <p className="mt-6 text-foreground/70 max-w-sm">
                {t(
                  "Six commitments that show up in the floor plans, the technical specs and the public spaces.",
                )}
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="border-t border-foreground/20">
                {differentiators.map((d, i) => (
                  <div
                    key={d.title}
                    className="grid grid-cols-[auto_1fr] gap-6 py-6 border-b border-foreground/10"
                  >
                    <span className="mono-stat text-foreground/70 text-sm pt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{t(d.title)}</h3>
                      <p className="mt-2 text-foreground/70 text-[15px] leading-relaxed">
                        {t(d.text)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe section-y">
        <div className="border-t border-foreground/15 pt-16 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl md:text-4xl max-w-xl text-balance">
            {t("Request the 2026 catalog or arrange a visit.")}
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors"
          >
            {t("Speak with the team")} <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
