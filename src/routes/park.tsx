import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { Figure } from "@/components/Figure";
import park from "@/assets/catalog/city-park.jpg.asset.json";
import playground from "@/assets/catalog/sports-playground.jpg.asset.json";
import rooftop from "@/assets/catalog/rooftop-terrace.jpg.asset.json";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/park")({
  head: () => ({
    meta: [
      { title: "Park & Recreation — Vinex Park, Viti" },
      { name: "description", content: "The city park in the centre of Viti and a recreation courtyard with a basketball court and playgrounds between the Vinex Park blocks." },
      { property: "og:title", content: "Park & Recreation at Vinex Park" },
      { property: "og:description", content: "Parku i Qytetit, a basketball court, playgrounds and a rooftop terrace at Vinex Park in Viti." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vinex-park.lovable.app/park" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vinex-park.lovable.app/park" }],
  }),
  component: ParkPage,
});

function ParkPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("Parku i Qytetit")}
        title={t("A city park in the centre of Viti.")}
        image={park.url}
        subtitle={t("Green space, play and recreation designed into Vinex Park from the start.")}
        stats={[
          { value: t("On-site"), label: t("City park") },
          { value: "1", label: t("Basketball court") },
          { value: t("Yes"), label: t("Playgrounds") },
        ]}
      />
      <StatGrid
        eyebrow={t("Park & recreation")}
        title={t("Room to play, between the blocks.")}
        body={<>
          <p>{t("Between the residential blocks sits a park and recreation courtyard with a basketball court and playgrounds.")}</p>
          <p>{t("Beyond the courtyard, the city park gives Viti a new green heart, right next to your home.")}</p>
        </>}
        rows={[
          { label: t("City park"), value: t("Centre of Viti") },
          { label: t("Courtyard"), value: t("Between the blocks") },
          { label: t("Sport"), value: t("Basketball court") },
          { label: t("Children"), value: t("Playgrounds") },
          { label: t("Rooftop terrace"), value: t("Yes") },
        ]}
      />
      <section className="container-luxe section-y grid md:grid-cols-2 gap-6 md:gap-8">
        <Figure src={playground.url} alt={t("Basketball court and playgrounds in the Vinex Park courtyard")} eyebrow={t("Recreation courtyard")} aspect="aspect-[4/5]" />
        <Figure src={rooftop.url} alt={t("Rooftop terrace render at Vinex Park")} eyebrow={t("Rooftop terrace")} aspect="aspect-[4/5]" />
      </section>
      <section className="dark-band">
        <div className="container-luxe section-y flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl md:text-5xl max-w-xl text-balance">{t("Live next to the park.")}</h2>
          <Link to="/residences" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-gold text-charcoal rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
            {t("Browse residences")} <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
