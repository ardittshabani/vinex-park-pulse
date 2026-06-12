import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Location & Connectivity — Vinex Park" },
      { name: "description", content: "Centrally located with seamless access to the city, schools, healthcare and transport." },
      { property: "og:title", content: "Vinex Park — Location" },
    ],
    links: [{ rel: "canonical", href: "/location" }],
  }),
  component: LocationPage,
});

function LocationPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("Location")}
        title={t("At the centre of everything.")}
        subtitle={t("Vinex Park sits where the city's main arteries meet — close to work, school, healthcare and weekend escapes.")}
        stats={[
          { value: "10 min", label: t("Prishtina centre") },
          { value: "35 min", label: t("Airport") },
          { value: "M2", label: t("Direct highway") },
        ]}
      />

      <StatGrid
        eyebrow={t("The neighbourhood")}
        title={t("A short walk from anywhere worth being.")}
        body={<p>{t("A walkable district served by major boulevards, public transit and the M2 highway — with the central plaza of Vinex Park as the natural meeting point.")}</p>}
        rows={[
          { label: t("City Centre"), value: "10", unit: "min" },
          { label: t("International School"), value: "8", unit: "min" },
          { label: t("Regional Hospital"), value: "12", unit: "min" },
          { label: t("Prishtina Airport"), value: "35", unit: "min" },
          { label: t("Highway M2"), value: t("Direct access") },
          { label: t("Public Transit"), value: t("On-site stop") },
        ]}
      />

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Map")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Find us on the map.")}</h2>
            <p className="mt-6 text-foreground/70 max-w-sm">{t("Vinex Park, M2 Highway, Shtime, Kosovo")}</p>
          </div>
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full overflow-hidden border border-foreground/15">
              <iframe
                title="Vinex Park map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=21.345%2C42.317%2C21.385%2C42.337&amp;layer=mapnik&amp;marker=42.327298,21.365924"
                className="size-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="eyebrow">{t("Getting here")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl">{t("Connected by design.")}</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-10 text-foreground/75">
            <div className="border-t border-foreground/15 pt-5">
              <div className="font-display text-lg font-semibold text-foreground">{t("By car")}</div>
              <p className="mt-3 text-[15px] leading-relaxed">{t("Direct access from the M2 highway with two dedicated entry points and ample underground parking.")}</p>
            </div>
            <div className="border-t border-foreground/15 pt-5">
              <div className="font-display text-lg font-semibold text-foreground">{t("By transit")}</div>
              <p className="mt-3 text-[15px] leading-relaxed">{t("A new public transit stop directly outside the complex connects to the city centre every 10 minutes.")}</p>
            </div>
            <div className="border-t border-foreground/15 pt-5">
              <div className="font-display text-lg font-semibold text-foreground">{t("On foot")}</div>
              <p className="mt-3 text-[15px] leading-relaxed">{t("Tree-lined pedestrian routes link Vinex Park to surrounding residential and business districts.")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
