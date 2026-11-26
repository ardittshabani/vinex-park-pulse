import { Navigation } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { Figure } from "@/components/Figure";
import park from "@/assets/catalog-photos/city-park.webp";
import parking from "@/assets/catalog-photos/parking.webp";
import masterplan from "@/assets/catalog/masterplan.jpg.asset.json";
import { useT } from "@/lib/i18n";
import { SiteExplorer } from "@/components/SiteExplorer";

// Three.js loads only on this page, and only after the browser has confirmed WebGL works.
const MassingScene = lazy(() => import("@/components/MassingScene"));

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function MassingSection() {
  const [ready, setReady] = useState<"checking" | "3d" | "static">("checking");
  useEffect(() => setReady(hasWebGL() ? "3d" : "static"), []);
  const { t } = useT();
  return (
    <section className="container-luxe section-y">
      <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
        <div className="lg:col-span-7">
          <div className="eyebrow">{t("3D massing")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("See the masterplan in three dimensions.")}</h2>
        </div>
        <p className="lg:col-span-5 text-foreground/70 max-w-md">
          {t("Drag to orbit and scroll to zoom. Two residential blocks of nine floors, the shopping centre and the park, shown as simple volumes.")}
        </p>
      </div>
      {ready === "3d" ? (
        <Suspense fallback={<div className="h-[60vh] min-h-[380px] rounded-md border border-foreground/10 bg-secondary/40" aria-hidden />}>
          <MassingScene />
        </Suspense>
      ) : (
        <Figure src={masterplan.url} alt={t("Masterplan of Vinex Park")} eyebrow={t("Masterplan")} caption={t("Static view, shown when 3D is not available on this device.")} aspect="aspect-[16/9]" />
      )}
    </section>
  );
}

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Location — Vinex Park, Viti" },
      { name: "description", content: "Vinex Park on Rr. Preshevës, 61000 Viti, Kosovo — with the city park at the heart of the development." },
      { property: "og:title", content: "Vinex Park — Location" },
      { property: "og:description", content: "Find Vinex Park on Rr. Preshevës, 61000 Viti, Kosovo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
        title={t("In the heart of Viti.")}
        subtitle={t("Vinex Park sits on Rr. Preshevës in the centre of Viti, with the city park designed into the development itself.")}
        stats={[
          { value: "Viti", label: t("City") },
          { value: "Kosovo", label: t("Country") },
          { value: "61000", label: t("Postal code") },
        ]}
      />

      <section className="container-luxe pt-12 md:pt-16">
        <Figure
          src={masterplan.url}
          alt={t("Masterplan render showing Vinex Park's residences, park and shopping centre on a single site")}
          eyebrow={t("Site overview")}
          caption={t("Two residential blocks, a central park and Qendra Tregtare on one address.")}
          aspect="aspect-[21/9]"
        />
      </section>

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-7">
            <div className="eyebrow">{t("Explore the site")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Step inside the courtyard.")}</h2>
          </div>
          <p className="lg:col-span-5 text-foreground/70">{t("Tap a number to see what is there. Everything is a few steps from home.")}</p>
        </div>
        <SiteExplorer />
      </section>

      <MassingSection />


      <StatGrid
        eyebrow={t("The neighbourhood")}
        title={t("A park at the centre of the city.")}
        body={<p>{t("Vinex Park brings together residences, public green space and a shopping centre on a single site in central Viti — a walkable everyday environment.")}</p>}
        rows={[
          { label: t("Address"), value: "Rr. Preshevës" },
          { label: t("Postal code"), value: "61000" },
          { label: t("City"), value: "Viti" },
          { label: t("Country"), value: "Kosovo" },
          { label: t("Setting"), value: t("Central Viti") },
          { label: t("Public space"), value: t("Parku i Qytetit on-site") },
        ]}
      />

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Map")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Find us on the map.")}</h2>
            <p className="mt-6 text-foreground/70 max-w-sm">{t("Rr. Preshevës, 61000 Viti, Kosovo")}</p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=42.327298,21.365924"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors"
            >
              <Navigation className="size-3.5" /> {t("Get directions")}
            </a>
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
          <div className="eyebrow">{t("On-site")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl">{t("Everything, on one address.")}</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-10 text-foreground/75">
            <div className="border-t border-foreground/15 pt-5">
              <div className="font-display text-lg font-semibold text-foreground">{t("City park")}</div>
              <p className="mt-3 text-[15px] leading-relaxed">{t("The Parku i Qytetit is integrated into the masterplan as a public green space at the centre of Viti.")}</p>
            </div>
            <div className="border-t border-foreground/15 pt-5">
              <div className="font-display text-lg font-semibold text-foreground">{t("Shopping centre")}</div>
              <p className="mt-3 text-[15px] leading-relaxed">{t("Qendra Tregtare sits within the complex, putting everyday retail steps from the residences.")}</p>
            </div>
            <div className="border-t border-foreground/15 pt-5">
              <div className="font-display text-lg font-semibold text-foreground">{t("Residences")}</div>
              <p className="mt-3 text-[15px] leading-relaxed">{t("Two residential blocks of nine floors rise over the park and shopping centre, with ten apartment types to choose from.")}</p>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <Figure
              src={park}
              alt={t("Aerial view of the city park inside Vinex Park")}
              eyebrow={t("The park at Vinex")}
              aspect="aspect-[4/5]"
            />
            <Figure
              src={parking}
              alt={t("Underground parking for residents and visitors at Vinex Park")}
              eyebrow={t("Underground parking")}
              caption={t("Underground parking for every resident and for visitors to the shopping centre.")}
              aspect="aspect-[4/5]"
            />
          </div>
        </div>
      </section>

    </>
  );
}
