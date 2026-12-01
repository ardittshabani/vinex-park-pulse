import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { MallSection } from "@/components/MallSection";
import { Figure } from "@/components/Figure";
import { photos } from "@/lib/photos.gen";
import { useT } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/mall")({
  head: () => ({
    meta: [
      { title: "Qendra Tregtare — Vinex Park" },
      { name: "description", content: "The shopping centre integrated into Vinex Park, Viti — everyday retail at the foot of the residences." },
      { property: "og:title", content: "Qendra Tregtare at Vinex Park" },
      { property: "og:description", content: "Explore the shopping centre integrated into Vinex Park in Viti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/mall` }],
  }),
  component: MallPage,
});

function MallPage() {
  const { t } = useT();

  return (
    <>
      <PageHero
        eyebrow={t("Qendra Tregtare")}
        title={t("Everyday life, downstairs.")}
        subtitle={t("A shopping centre built into the Vinex Park masterplan — daily needs and casual visits without leaving the complex.")}
        stats={[
          { value: t("On-site"), label: t("Setting") },
          { value: "Viti", label: t("Location") },
          { value: t("Integrated"), label: t("With residences") },
        ]}
      />

      <section className="container-luxe pt-12 md:pt-16">
        <Figure
          src={photos.mallAerial}
          alt={t("Aerial render of Qendra Tregtare at Vinex Park")}
          eyebrow={t("Qendra Tregtare")}
          caption={t("Retail laid out next to the residential blocks and city park.")}
          aspect="aspect-[3/2] md:aspect-[21/9]"
        />
      </section>

      <MallSection />


      <StatGrid
        eyebrow={t("About Qendra Tregtare")}
        title={t("A village-scale shopping centre.")}
        body={<>
          <p>{t("Qendra Tregtare is woven into the Vinex Park masterplan rather than placed beside it — so the residential blocks, the city park and the retail spaces share a single ground plane.")}</p>
          <p>{t("Tenant mix, opening dates and leasing details are being finalised. Get in touch with our team for the latest information.")}</p>
        </>}
        rows={[
          { label: t("Setting"), value: t("Within Vinex Park complex") },
          { label: t("Adjacent to"), value: t("Residential blocks & city park") },
          { label: t("Address"), value: "Rr. Preshevës, Viti" },
          { label: t("Tenant mix"), value: t("In planning") },
        ]}
      />
    </>
  );
}
