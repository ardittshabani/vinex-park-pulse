import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinex Park — A New Way to Live, Shop & Thrive" },
      { name: "description", content: "An open-air mall, modern residences and a vibrant community — all in one destination." },
      { property: "og:title", content: "Vinex Park" },
      { property: "og:description", content: "Live, shop and thrive at Vinex Park." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const unitMix = [
  { type: "Studio", size: "42 m²", from: "€78,000", avail: "Limited" },
  { type: "1 BR",   size: "58 – 64 m²", from: "€112,000", avail: "Available" },
  { type: "2 BR",   size: "92 – 98 m²", from: "€186,000", avail: "Available" },
  { type: "3 BR",   size: "138 m²", from: "€278,000", avail: "Available" },
  { type: "Penthouse", size: "210 – 245 m²", from: "€520,000", avail: "Few left" },
];

function Index() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("Vinex Park · Shtime, Kosovo")}
        title={t("A new way to live, shop & thrive.")}
        subtitle={t("A mixed-use urban village uniting 640 residences, an open-air mall and the warmth of community life — at the heart of Kosovo.")}
        stats={[
          { value: "640", label: t("Residences") },
          { value: "6.5 ha", label: t("Plot area") },
          { value: "180+", label: t("Stores & Venues") },
          { value: "Q4 2026", label: t("Delivery") },
        ]}
      >
        <div className="mt-10 flex flex-wrap gap-3 reveal reveal-delay-3">
          <Link to="/about" className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
            {t("Explore the project")} <ArrowRight className="size-3.5" />
          </Link>
          <Link to="/residences" className="inline-flex items-center gap-2 border border-foreground/30 px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-foreground transition-colors">
            {t("Browse residences")}
          </Link>
        </div>
      </PageHero>

      <StatGrid
        eyebrow={t("The project")}
        title={t("One destination, designed end-to-end.")}
        body={<>
          <p>{t("Vinex Park is a single integrated neighbourhood — residences, retail, services and public space planned together rather than stacked on top of each other.")}</p>
          <p>{t("The masterplan organises six volumes around a central plaza, with retail at street level, residences above and parking below.")}</p>
        </>}
        rows={[
          { label: t("Location"), value: "Shtime, Kosovo" },
          { label: t("Plot area"), value: "6.5", unit: "ha" },
          { label: t("Gross floor area"), value: "120,000", unit: "m²" },
          { label: t("Residences"), value: "640" },
          { label: t("Retail GLA"), value: "42,000", unit: "m²" },
          { label: t("Parking"), value: "1,100", unit: t("spaces") },
          { label: t("Green & public space"), value: "38", unit: "%" },
          { label: t("Floors"), value: "12" },
        ]}
      />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="eyebrow">{t("Unit mix & pricing")}</div>
              <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Find the right home.")}</h2>
              <p className="mt-6 text-foreground/70 max-w-sm">{t("Starting prices indicative; orientation, floor and view influence final pricing. All units VAT inclusive.")}</p>
              <Link to="/residences" className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground hover:text-stone-warm">
                {t("Full unit explorer")} <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-foreground/20">
                <div className="grid grid-cols-[1fr_1.2fr_1fr_auto] gap-4 py-3 text-[10px] uppercase tracking-[0.18em] text-foreground/55 border-b border-foreground/15">
                  <span>{t("Type")}</span><span>{t("Size")}</span><span>{t("From")}</span><span>{t("Status")}</span>
                </div>
                {unitMix.map((u) => (
                  <div key={u.type} className="grid grid-cols-[1fr_1.2fr_1fr_auto] gap-4 py-4 border-b border-foreground/10 items-baseline">
                    <span className="font-display font-medium">{t(u.type)}</span>
                    <span className="mono-stat text-foreground/80">{u.size}</span>
                    <span className="mono-stat">{u.from}</span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-stone-warm">{t(u.avail)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatGrid
        eyebrow={t("Location & connectivity")}
        title={t("Where the city's main arteries meet.")}
        body={<p>{t("Direct access to the M2 highway, public transit at the door, and everything you need within a short walk or drive.")}</p>}
        rows={[
          { label: t("Prishtina city centre"), value: "10", unit: "min" },
          { label: t("Prishtina airport"), value: "35", unit: "min" },
          { label: t("International School"), value: "8", unit: "min" },
          { label: t("Regional Hospital"), value: "12", unit: "min" },
          { label: t("Highway M2"), value: t("Direct access") },
          { label: t("Public transit"), value: t("On-site stop") },
        ]}
      />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <StatGrid
          eyebrow={t("Sustainability & specs")}
          title={t("Engineered for the long term.")}
          body={<p>{t("Every apartment is built to international thermal and acoustic standards, with materials chosen to age well and operate efficiently.")}</p>}
          rows={[
            { label: t("Energy class"), value: "A" },
            { label: t("Wall U-value"), value: "0.18", unit: "W/m²K" },
            { label: t("Window U-value"), value: "1.1", unit: "W/m²K" },
            { label: t("Acoustic insulation"), value: "≥ 52", unit: "dB" },
            { label: t("PV-ready roofs"), value: t("Yes") },
            { label: t("EV charging"), value: t("All parking levels") },
            { label: t("Materials"), value: t("Oak · stone · brushed metals") },
            { label: t("Certification"), value: "EDGE / BREEAM target" },
          ]}
        />
      </section>

      <section className="container-luxe section-y">
        <div className="border-t border-foreground/15 pt-16 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow">{t("Leasing & Investment")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance max-w-2xl">{t("Be part of the next chapter of the city.")}</h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
              {t("Contact our team")} <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
