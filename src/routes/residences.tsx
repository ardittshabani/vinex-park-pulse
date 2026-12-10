import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import aerial from "@/assets/catalog/aerial-render.jpg.asset.json";
import { useT } from "@/lib/i18n";
import { UnitExplorer } from "@/components/UnitExplorer";
import { BlockSelector } from "@/components/BlockSelector";
import { AerialApproach } from "@/components/AerialApproach";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/residences")({
  head: () => ({
    meta: [
      { title: "Residences — Vinex Park" },
      {
        name: "description",
        content:
          "Vinex Park, Viti: 7 residential blocks planned. 17 apartment types in Blocks 1, 2 and 3, from 61 m² 1-bedrooms to 137 m² 3-bedrooms.",
      },
      { property: "og:title", content: "Residences at Vinex Park" },
      {
        property: "og:description",
        content:
          "Explore 17 apartment types in Blocks 1, 2 and 3 of the 7 planned blocks at Vinex Park in Viti.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/residences` }],
  }),
  component: ResidencesPage,
});

const amenities: { label: string; value: string }[] = [
  { label: "Individual heat pumps", value: "One per residence" },
  { label: "Waste lift", value: "Every floor" },
  { label: "City park", value: "Integrated on-site" },
  { label: "Shopping centre", value: "Within the complex" },
  { label: "Residential blocks", value: "7" },
  { label: "Residential floors", value: "9" },
];

function ResidencesPage() {
  const { t } = useT();

  return (
    <>
      <PageHero
        eyebrow={t("Residences")}
        title={t("A quieter life, in the heart of Viti.")}
        subtitle={t(
          "17 apartment types in Blocks 1, 2 and 3. In Blocks 1 and 2, each plan is available on every floor from 1 to 9.",
        )}
        stats={[
          { value: "17", label: t("Unit types") },
          { value: "7", label: t("Blocks") },
          { value: "9", label: t("Residential floors") },
          { value: "61–137", label: t("Apartment size (m²)") },
        ]}
      />

      <StatGrid
        eyebrow={t("Living at Vinex Park")}
        title={t("Designed around light, air and ease.")}
        body={
          <>
            <p>
              {t(
                "In Blocks 1 and 2, every plan runs across all nine floors, so every type is available with the orientation and view that suit you.",
              )}
            </p>
            <p>
              {t(
                "Each residence comes with its own heat pump, and every floor has a dedicated waste lift — small details that make daily life simpler.",
              )}
            </p>
          </>
        }
        rows={[
          { label: t("Residential floors"), value: "1 – 9" },
          { label: t("Residential blocks"), value: "7" },
          { label: t("1-bedroom from"), value: "61.51", unit: "m²" },
          { label: t("2-bedroom range"), value: "86.68 – 104.27", unit: "m²" },
          { label: t("3-bedroom range"), value: "120.18 – 137.10", unit: "m²" },
          { label: t("Penthouses (floor 10)"), value: "215.47 – 287.10", unit: "m²" },
          { label: t("Heating"), value: t("Individual heat pump") },
        ]}
      />

      {/* From above to the floor plate: the render moves closer as it scrolls by */}
      <AerialApproach src={aerial.url} />
      <BlockSelector />
      <UnitExplorer />

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Amenities")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">
              {t("Every day, considered.")}
            </h2>
            <p className="mt-6 text-foreground/70 max-w-sm">
              {t("The conveniences built into the project from day one.")}
            </p>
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
          <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl mx-auto text-balance">
            {t("Reserve your place at Vinex Park.")}
          </h2>
          <p className="mt-5 text-foreground/70 max-w-xl mx-auto">
            {t("Speak with our team to arrange a viewing or request the full catalog.")}
          </p>
          <Link
            to="/contact"
            search={{ topic: "viewing" }}
            className="mt-10 inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors"
          >
            {t("Book a private viewing")} <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
