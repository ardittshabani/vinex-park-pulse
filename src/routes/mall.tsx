import { whatsappLink } from "@/components/WhatsAppButton";
import { MessageCircle } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { Figure } from "@/components/Figure";
import mall from "@/assets/catalog/qendra-tregtare.jpg.asset.json";
import { useT } from "@/lib/i18n";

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
    links: [{ rel: "canonical", href: "/mall" }],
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
          src={mall.url}
          alt={t("Aerial render of Qendra Tregtare at Vinex Park")}
          eyebrow={t("Qendra Tregtare")}
          caption={t("Retail laid out next to the residential blocks and city park.")}
          aspect="aspect-[4/5] md:aspect-[16/9]"
        />
      </section>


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

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10 items-end border-t border-foreground/15 pt-16">
          <div className="lg:col-span-7">
            <div className="eyebrow">{t("Leasing")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance max-w-2xl">{t("Bring your brand to Qendra Tregtare.")}</h2>
            <p className="mt-5 text-foreground/70 max-w-xl">{t("Talk to our team about availability, unit sizes and opening timelines.")}</p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/contact" search={{ tab: "leasing" }} className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
                {t("Request a leasing pack")} <ArrowRight className="size-3.5" />
              </Link>
              <a href={whatsappLink(t("Hello, I'm interested in leasing a space at Qendra Tregtare."))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-foreground/25 px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-foreground transition-colors">
                <MessageCircle className="size-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
