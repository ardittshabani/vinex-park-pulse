import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { BuildingSection } from "@/components/BuildingSection";
import { Figure } from "@/components/Figure";
import { photos } from "@/lib/photos.gen";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/infrastructure")({
  head: () => ({
    meta: [
      { title: "Infrastructure — Heat pumps, waste lift & parking | Vinex Park" },
      {
        name: "description",
        content:
          "Individual heat pumps for every residence, a waste lift on every floor, and car parking with storage units and bicycle parking at Vinex Park, Viti.",
      },
      { property: "og:title", content: "Infrastructure at Vinex Park" },
      {
        property: "og:description",
        content: "Heat pumps, waste lift on every floor, parking, storage and bicycle parking.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vinex-park.lovable.app/infrastructure" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vinex-park.lovable.app/infrastructure" }],
  }),
  component: InfraPage,
});

function InfraPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("Infrastructure")}
        title={t("Built for easier everyday living.")}
        subtitle={t(
          "Heat pumps, a waste lift on every floor and parking with storage — designed into every block.",
        )}
        stats={[
          { value: "1", label: t("Heat pump per residence") },
          { value: "9", label: t("Floors with waste lift") },
        ]}
      />
      <BuildingSection />
      <StatGrid
        eyebrow={t("Waste lift & heat pumps")}
        title={t("Comfort and cleanliness on every floor.")}
        body={
          <>
            <p>{t("Every residence has its own heat pump for efficient heating and cooling.")}</p>
            <p>{t("A waste lift on every floor keeps waste out of the stairs and corridors.")}</p>
          </>
        }
        rows={[
          { label: t("Heating & cooling"), value: t("Individual heat pump per residence") },
          { label: t("Waste system"), value: t("Waste lift on every floor") },
        ]}
      />
      <section className="container-luxe pb-16 md:pb-24 grid grid-cols-2 gap-3 sm:gap-6 max-w-2xl">
        <Figure
          src={photos.heatPump}
          alt={t("An individual heat pump for every residence")}
          eyebrow={t("Heat pump")}
          aspect="aspect-square"
          sizes="(min-width: 768px) 330px, 50vw"
        />
        <Figure
          src={photos.wasteLift}
          alt={t("A waste lift on every floor")}
          eyebrow={t("Waste lift")}
          aspect="aspect-square"
          sizes="(min-width: 768px) 330px, 50vw"
        />
      </section>
      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Figure
              src={photos.parking}
              alt={t("Car parking area with storage units at Vinex Park")}
              eyebrow={t("Parking")}
              aspect="aspect-[3/2]"
              sizes="(min-width: 1024px) 700px, 100vw"
            />
          </div>
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Parking")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">
              {t("Parking, storage and bikes.")}
            </h2>
            <dl className="mt-8 border-t border-foreground/15">
              {[t("Car parking area"), t("Storage units"), t("Bicycle parking")].map((v) => (
                <div key={v} className="spec-row">
                  <dt className="text-foreground/80">{v}</dt>
                  <dd className="mono-stat text-foreground/70 text-sm">{t("Yes")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="dark-band">
        <div className="container-luxe section-y flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl md:text-5xl max-w-xl text-balance">
            {t("Questions about the building?")}
          </h2>
          <Link
            to="/contact"
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-gold text-charcoal rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors"
          >
            {t("Contact our team")} <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
