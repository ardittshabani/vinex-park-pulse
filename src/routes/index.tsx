import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatGrid } from "@/components/StatGrid";
import { Figure } from "@/components/Figure";
import heroAerial from "@/assets/catalog/hero-aerial.png.asset.json";
import heroPark from "@/assets/hero-park.jpg";
import tourVideo from "@/assets/vinex-tour.mp4";
import aerial from "@/assets/catalog/aerial-render.jpg.asset.json";
import park from "@/assets/catalog/city-park.jpg.asset.json";
import sustainability from "@/assets/catalog/rooftop-terrace.jpg.asset.json";
import { useT } from "@/lib/i18n";
import { VideoTourModal } from "@/components/VideoTourModal";
import { units as catalogUnits } from "@/lib/units";
import { whatsappLink } from "@/components/WhatsAppButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinex Park — Where innovation meets nature" },
      { name: "description", content: "Vinex Park 2026 — modern residences, city park and shopping centre in Viti, Kosovo. Where innovation meets nature." },
      { property: "og:title", content: "Vinex Park" },
      { property: "og:description", content: "Where innovation meets nature — Vinex Park, Viti, Kosovo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: heroAerial.url },
      { name: "twitter:image", content: heroAerial.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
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
          sameAs: ["https://www.instagram.com/vinexpark", "https://www.facebook.com/share/1ECDwwWyJd/"],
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
      <PageHero
        eyebrow={t("Vinex Park · Viti, Kosovo")}
        title={t("Where innovation meets nature.")}
        image={heroPark}
        animated
        subtitle={t("A mixed-use development uniting modern residences, a city park and an integrated shopping centre — in the heart of Viti.")}
        stats={[
          { value: "2", label: t("Residential blocks") },
          { value: "9", label: t("Floors") },
          { value: "10", label: t("Unit types") },
          { value: "61–137", label: t("Size (m²)") },
        ]}
      >
        <div className="mt-10 flex flex-wrap gap-3 reveal reveal-delay-3">
          <Link to="/residences" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-gold text-charcoal rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-cream">
            {t("Browse residences")} <ArrowRight className="size-3.5" />
          </Link>
          <Link to="/about" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border border-cream/40 rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] hover:border-cream">
            {t("About the project")}
          </Link>
          <VideoTourModal poster={heroPark} videoSrc={tourVideo} />
        </div>
      </PageHero>

      <div data-no-reveal className="overflow-hidden border-b border-foreground/10 bg-secondary py-5" aria-hidden>
        <div className="marquee-track gap-12 font-display text-2xl md:text-3xl italic text-foreground/70 whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              {t("Residences")} <span className="text-stone-warm not-italic">✦</span> {t("Park")} <span className="text-stone-warm not-italic">✦</span> {t("Shopping centre")} <span className="text-stone-warm not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      <StatGrid
        eyebrow={t("The project")}
        title={t("One destination, designed end-to-end.")}
        body={<>
          <p>{t("Vinex Park is an integrated neighbourhood by Vinex sh.p.k. — residences, a public park and a shopping centre planned together as a single place.")}</p>
          <p>{t("Two residential blocks rise nine floors above a shared ground plane, with the city park and Qendra Tregtare woven through the masterplan.")}</p>
        </>}
        rows={[
          { label: t("Location"), value: "Viti, Kosovo" },
          { label: t("Address"), value: "Rr. Preshevës" },
          { label: t("Residential blocks"), value: "2" },
          { label: t("Floors"), value: "9" },
          { label: t("Unit types"), value: "10" },
          { label: t("Unit size range"), value: "61 – 137", unit: "m²" },
          { label: t("Shopping centre"), value: t("Integrated on-site") },
          { label: t("City park"), value: t("Parku i Qytetit") },
        ]}
      />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="eyebrow">{t("Unit mix")}</div>
              <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Ten plans across two blocks.")}</h2>
              <p className="mt-6 text-foreground/70 max-w-sm">{t("From 1-bedroom homes of 61 m² to 3-bedroom residences of 137 m² — every type runs across floors 1 to 9.")}</p>
              <Link to="/residences" className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground hover:text-stone-warm">
                {t("Full unit explorer")} <ArrowRight className="size-3.5" />
              </Link>
              <div className="mt-10">
                <Figure
                  src={aerial.url}
                  alt={t("Street-level render of the Vinex Park residential blocks")}
                  eyebrow={t("Block render")}
                  aspect="aspect-[4/3]"
                />
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-foreground/20">
                <div className="grid grid-cols-[0.9fr_0.8fr_1fr_1fr] gap-4 py-3 text-[10px] uppercase tracking-[0.18em] text-foreground/55 border-b border-foreground/15">
                  <span>{t("Block")}</span><span>{t("Type")}</span><span>{t("Rooms")}</span><span>{t("Area")}</span>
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
              src={park.url}
              alt={t("The city park at the centre of Vinex Park, Viti")}
              eyebrow={t("Parku i Qytetit")}
              caption={t("A public green heart designed into the masterplan.")}
              aspect="aspect-[4/5]"
            />
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="eyebrow">{t("Location")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("In the centre of Viti.")}</h2>
            <p className="mt-6 text-foreground/70 max-w-sm">{t("Vinex Park sits on Rr. Preshevës in Viti, with the city park positioned at the heart of the development.")}</p>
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
            <Figure
              src={sustainability.url}
              alt={t("Rooftop terrace render at Vinex Park")}
              eyebrow={t("Rooftop terrace")}
              aspect="aspect-[4/5]"
            />
          </div>
          <div className="lg:col-span-7">
            <div className="eyebrow">{t("Sustainability & specs")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Engineered for the long term.")}</h2>
            <p className="mt-6 text-foreground/70 max-w-xl">{t("Every residence is equipped for efficient, modern living — with individual heat pumps and a waste lift on every floor.")}</p>
            <dl className="mt-8 border-t border-foreground/15">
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
            <h2 className="mt-4 text-4xl md:text-6xl text-balance max-w-2xl">{t("Speak with our team.")}</h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link to="/contact" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-gold text-charcoal rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
              {t("Contact our team")} <ArrowRight className="size-3.5" />
            </Link>
            <a href="tel:+38344874177" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border border-cream/40 rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] hover:border-cream">
              <Phone className="size-3.5" /> {t("Call us")}
            </a>
            <a href={whatsappLink(t("Hello, I'm interested in Vinex Park."))} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border border-cream/40 rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] hover:border-cream">
              <MessageCircle className="size-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
