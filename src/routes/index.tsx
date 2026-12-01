import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { PARK } from "@/components/hero/presets";
import { StatGrid } from "@/components/StatGrid";
import { Figure } from "@/components/Figure";
import heroAerial from "@/assets/catalog/hero-aerial.png.asset.json";
import { photos } from "@/lib/photos.gen";
import tourVideo from "@/assets/vinex-tour-720.mp4";
import tourPoster from "@/assets/vinex-tour-poster.webp";
import { useT } from "@/lib/i18n";
import { VideoTourModal } from "@/components/VideoTourModal";
import { units as catalogUnits } from "@/lib/units";
import { whatsappLink } from "@/components/WhatsAppButton";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinex Park — Where innovation meets nature" },
      {
        name: "description",
        content:
          "Vinex Park 2026 — modern residences, city park and shopping centre in Viti, Kosovo. Where innovation meets nature.",
      },
      { property: "og:title", content: "Vinex Park" },
      {
        property: "og:description",
        content: "Where innovation meets nature — Vinex Park, Viti, Kosovo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: heroAerial.url },
      { name: "twitter:image", content: heroAerial.url },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Vinex Park",
          url: "https://vinex-park.lovable.app",
          logo: "https://vinex-park.lovable.app/vinex-logo.png",
          description:
            "Mixed-use development with residences, a city park and an integrated shopping centre in Viti, Kosovo.",
          sameAs: [
            "https://www.instagram.com/vinexpark",
            "https://www.facebook.com/share/1ECDwwWyJd/",
          ],
          telephone: "+383 44 874 177",
          email: "vinexshpk@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rr. Preshevës",
            postalCode: "61000",
            addressLocality: "Viti",
            addressCountry: "XK",
          },
        }),
      },
    ],
  }),
  component: Index,
});

// Source: Vinex Park Katalogu 2026 (see src/lib/units.ts)
const unitMix = catalogUnits.map((u) => ({
  slug: u.slug,
  block: u.block,
  type: u.name,
  rooms: `${u.bedrooms}-bedroom`,
  size: `${u.area} m²`,
}));

function Index() {
  const { t } = useT();
  return (
    <>
      <CinematicHero
        title={t("Where innovation meets nature.")}
        subtitle={t(
          "A mixed-use development uniting modern residences, a city park and an integrated shopping centre — in the heart of Viti.",
        )}
        location={t("Viti, Kosovo")}
        photo={photos.heroPark}
        preset={PARK}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/residences" className="btn-solid sm:w-auto">
            {t("Browse residences")} <ArrowRight className="size-3.5" />
          </Link>
          <Link to="/about" className="btn-ghost sm:w-auto text-cream">
            {t("About the project")}
          </Link>
          <VideoTourModal poster={tourPoster} videoSrc={tourVideo} />
        </div>
      </CinematicHero>

      <StatGrid
        eyebrow={t("The project")}
        title={t("One destination, designed end-to-end.")}
        body={
          <>
            <p>
              {t(
                "Vinex Park is an integrated neighbourhood by Vinex sh.p.k. — residences, a public park and a shopping centre planned together as a single place.",
              )}
            </p>
            <p>
              {t(
                "7 residential blocks are planned on a shared ground plane, with the city park and Qendra Tregtare woven through the masterplan.",
              )}
            </p>
          </>
        }
        rows={[
          { label: t("Location"), value: "Viti, Kosovo" },
          { label: t("Address"), value: "Rr. Preshevës" },
          { label: t("Residential blocks"), value: "7" },
          { label: t("Residential floors"), value: "9" },
          { label: t("Unit types"), value: "10" },
          { label: t("Apartment size range"), value: "61 – 137", unit: "m²" },
          { label: t("Penthouse floor"), value: "10" },
          { label: t("Penthouse sizes"), value: "215.47 – 287.10", unit: "m²" },
          { label: t("Shopping centre"), value: t("Integrated on-site") },
          { label: t("City park"), value: t("Parku i Qytetit") },
        ]}
      />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="eyebrow">{t("Unit mix")}</div>
              <h2 className="mt-4 text-4xl md:text-5xl text-balance">
                {t("Ten plans in Block 1 and Block 2.")}
              </h2>
              <p className="mt-6 text-foreground/70 max-w-sm">
                {t(
                  "From 1-bedroom homes of 61 m² to 3-bedroom residences of 137 m² — every type runs across floors 1 to 9.",
                )}
              </p>
              <Link
                to="/residences"
                className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground hover:text-stone-warm"
              >
                {t("Full unit explorer")} <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-foreground/20">
                <div className="grid grid-cols-[0.9fr_0.8fr_1fr_1fr] gap-4 py-3 text-[11px] uppercase tracking-[0.16em] text-foreground/75 border-b border-foreground/15">
                  <span>{t("Block")}</span>
                  <span>{t("Type")}</span>
                  <span>{t("Rooms")}</span>
                  <span>{t("Area")}</span>
                </div>
                {unitMix.map((u) => (
                  <Link
                    key={u.slug}
                    to="/residences/$slug"
                    params={{ slug: u.slug }}
                    className="grid grid-cols-[0.9fr_0.8fr_1fr_1fr] gap-4 py-3.5 border-b border-foreground/10 items-baseline transition-colors duration-200 hover:bg-gold/10"
                  >
                    <span className="text-sm text-foreground/70">{t(u.block)}</span>
                    <span className="text-sm font-medium">{u.type}</span>
                    <span className="text-sm text-foreground/80">{t(u.rooms)}</span>
                    <span className="mono-stat text-sm">{u.size}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Figure
              src={photos.cityPark}
              alt={t("The city park at the centre of Vinex Park, Viti")}
              eyebrow={t("Parku i Qytetit")}
              caption={t("A public green heart designed into the masterplan.")}
              aspect="aspect-[3/2]"
              sizes="(min-width: 1024px) 700px, 100vw"
            />
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="eyebrow">{t("Location")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">
              {t("In the centre of Viti.")}
            </h2>
            <p className="mt-6 text-foreground/70 max-w-sm">
              {t(
                "Vinex Park sits on Rr. Preshevës in Viti, with the city park positioned at the heart of the development.",
              )}
            </p>
            <dl className="mt-8 border-t border-foreground/15">
              {[
                { label: t("Address"), value: "Rr. Preshevës, 61000 Viti" },
                { label: t("Setting"), value: t("Centre of Viti") },
                { label: t("City park"), value: t("On-site") },
                { label: t("Shopping centre"), value: t("Integrated") },
              ].map((r) => (
                <div key={r.label} className="spec-row">
                  <dt className="text-foreground/80">{r.label}</dt>
                  <dd className="mono-stat text-foreground/70 text-sm">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("Sustainability & specs")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">
              {t("Engineered for the long term.")}
            </h2>
            <p className="mt-6 text-foreground/70 max-w-xl">
              {t(
                "Every residence is equipped for efficient, modern living — with individual heat pumps and a waste lift on every floor.",
              )}
            </p>
          </div>
          <div className="lg:col-span-7">
            <dl className="border-t border-foreground/15">
              {[
                { label: t("Heating & cooling"), value: t("Individual heat pump per residence") },
                { label: t("Waste system"), value: t("Waste lift on every floor") },
                { label: t("Public space"), value: t("City park integrated on-site") },
                { label: t("Mixed use"), value: t("Residences + shopping centre") },
                { label: t("Construction"), value: t("Modern, durable materials") },
              ].map((r) => (
                <div key={r.label} className="spec-row">
                  <dt className="text-foreground/80">{r.label}</dt>
                  <dd className="mono-stat text-foreground/70 text-sm">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="dark-band">
        <div className="container-luxe section-y grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow !text-gold">{t("Reservations")}</div>
            <h2 className="mt-4 text-4xl md:text-6xl text-balance max-w-2xl">
              {t("Speak with our team.")}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link to="/contact" className="btn-solid sm:w-auto">
              {t("Contact our team")} <ArrowRight className="size-3.5" />
            </Link>
            <a href="tel:+38344874177" className="btn-ghost sm:w-auto text-cream">
              <Phone className="size-3.5" /> {t("Call us")}
            </a>
            <a
              href={whatsappLink(t("Hello, I'm interested in Vinex Park."))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost sm:w-auto text-cream"
            >
              <MessageCircle className="size-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
