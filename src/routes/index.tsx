import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, ShoppingBag, UtensilsCrossed, Sparkles, ArrowRight, Calendar } from "lucide-react";
import heroImg from "@/assets/hero-complex.jpg";
import mallImg from "@/assets/mall-village.jpg";
import residencesImg from "@/assets/residences-interior.jpg";
import aboutImg from "@/assets/about-architecture.jpg";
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

const stats = [
  { value: "120,000", label: "Total m²" },
  { value: "180+", label: "Stores & Venues" },
  { value: "640", label: "Residential Units" },
  { value: "Q4 2026", label: "Completion" },
];

const zones = [
  { icon: Building2, title: "Residences", text: "Curated apartments from studios to penthouses, finished to a refined standard.", to: "/residences" as const, img: residencesImg },
  { icon: ShoppingBag, title: "The Village Mall", text: "An open-air promenade of fashion, lifestyle and concept retail.", to: "/mall" as const, img: mallImg },
  { icon: UtensilsCrossed, title: "Dining & Cafés", text: "From morning espresso to candle-lit dinners along the central plaza.", to: "/mall" as const, img: heroImg },
  { icon: Sparkles, title: "Services & Wellness", text: "A spa, fitness club, clinics and family services — minutes from your door.", to: "/mall" as const, img: aboutImg },
];

const news = [
  { date: "May 12, 2026", tag: "Construction", title: "Phase II structural works completed ahead of schedule" },
  { date: "Apr 28, 2026", tag: "Leasing", title: "First wave of flagship tenants confirmed for The Village" },
  { date: "Apr 02, 2026", tag: "Community", title: "Vinex Park breaks ground on central plaza and water feature" },
];

function Index() {
  const { t } = useT();
  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
        <img src={heroImg} alt="Vinex Park complex at twilight" className="absolute inset-0 size-full object-cover scale-105" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
        <div className="relative h-full container-luxe flex flex-col justify-end pb-24 text-cream">
          <div className="eyebrow text-gold reveal">{t("Vinex Park · Prishtina")}</div>
          <h1 className="mt-5 font-display text-6xl md:text-8xl max-w-5xl leading-[0.95] text-balance reveal reveal-delay-1">
            {t("A new way to")} <em className="text-gold not-italic">{t("live")}</em>{t(", shop & thrive.")}
          </h1>
          <p className="mt-6 max-w-xl text-cream/85 text-lg reveal reveal-delay-2">
            {t("A mixed-use urban village uniting modern residences, an open-air mall, and the warmth of community life.")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4 reveal reveal-delay-3">
            <Link to="/about" className="inline-flex items-center gap-2 bg-gold text-charcoal px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold-soft transition-all">
              {t("Explore the Complex")} <ArrowRight className="size-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 border border-cream/40 text-cream px-7 py-4 text-xs uppercase tracking-[0.2em] hover:border-gold hover:text-gold transition-all">
              {t("Lease a Space")}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 right-10 hidden md:flex flex-col items-center gap-3 text-cream/60 text-[10px] uppercase tracking-[0.3em]">
          <span>{t("Scroll")}</span>
          <div className="h-12 w-px bg-cream/30" />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-charcoal text-cream">
        <div className="container-luxe py-16 grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`text-center md:text-left ${i > 0 ? "md:border-l md:border-cream/15 md:pl-8" : ""}`}>
              <div className="font-display text-4xl md:text-5xl text-gold">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/60">{t(s.label)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="container-luxe py-28 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t("What is Vinex Park")}</div>
          <h2 className="mt-4 font-display text-5xl text-balance">{t("One destination, many lives.")}</h2>
          <span className="gold-rule mt-6" />
        </div>
        <div className="lg:col-span-7 space-y-6 text-lg leading-relaxed text-foreground/80">
          <p>{t("Vinex Park is more than a development — it is a quietly ambitious vision for how a modern city neighbourhood should feel. Walkable, generous with light and greenery, hospitable from morning coffee to evening dinner.")}</p>
          <p>{t("Designed around an open-air village square, the project brings together refined residences, considered retail and the small daily rituals of community life. A place that is yours — whether you live here, work here, or simply come to enjoy a Saturday afternoon.")}</p>
        </div>
      </section>

      {/* ZONES */}
      <section className="bg-secondary/40 py-28">
        <div className="container-luxe">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
            <div>
              <div className="eyebrow">{t("Inside the village")}</div>
              <h2 className="mt-4 font-display text-5xl">{t("Four worlds, one address.")}</h2>
            </div>
            <Link to="/about" className="text-sm text-foreground/70 hover:text-gold inline-flex items-center gap-2">
              {t("Read the full vision")} <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {zones.map((z) => (
              <Link
                to={z.to}
                key={z.title}
                className="group relative overflow-hidden bg-card hover-lift block"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={z.img} alt={t(z.title)} loading="lazy"
                    className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3">
                    <z.icon className="size-5 text-gold" />
                    <span className="eyebrow !text-foreground/60">{t(z.title)}</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl">{t(z.title)}</h3>
                  <p className="mt-3 text-foreground/70">{t(z.text)}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-gold text-xs uppercase tracking-[0.2em]">
                    {t("Discover")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MALL FEATURE */}
      <section className="container-luxe py-28 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <img src={mallImg} alt="The Village Mall at dusk" loading="lazy" className="w-full aspect-[4/3] object-cover" />
        </div>
        <div className="lg:col-span-5 order-1 lg:order-2">
          <div className="eyebrow">{t("The Village Mall")}</div>
          <h2 className="mt-4 font-display text-5xl text-balance">{t("An open-air promenade, made for evenings.")}</h2>
          <p className="mt-6 text-lg text-foreground/75">{t("String lights, stone underfoot, a soft hum of conversation. The Village blends international brands with local artisans, restaurants and cafés along a single, walkable spine.")}</p>
          <div className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-8">
            <div><div className="font-display text-3xl text-gold">180+</div><div className="text-xs uppercase tracking-[0.2em] text-foreground/60 mt-1">{t("Stores")}</div></div>
            <div><div className="font-display text-3xl text-gold">38</div><div className="text-xs uppercase tracking-[0.2em] text-foreground/60 mt-1">{t("Restaurants")}</div></div>
          </div>
          <Link to="/mall" className="mt-8 inline-flex items-center gap-2 bg-charcoal text-cream px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-charcoal transition-all">
            {t("Explore the mall")} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* NEWS */}
      <section className="bg-secondary/40 py-28">
        <div className="container-luxe">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <div className="eyebrow">{t("Latest")}</div>
              <h2 className="mt-4 font-display text-5xl">{t("News & announcements")}</h2>
            </div>
            <Link to="/news" className="text-sm hover:text-gold inline-flex items-center gap-2">{t("All news")} <ArrowRight className="size-4" /></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {news.map((n) => (
              <article key={n.title} className="bg-card p-8 hover-lift">
                <div className="flex items-center gap-3 text-xs text-foreground/60">
                  <Calendar className="size-3.5 text-gold" /> {n.date}
                  <span className="ml-auto text-gold uppercase tracking-[0.18em]">{t(n.tag)}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl leading-snug">{t(n.title)}</h3>
                <Link to="/news" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/70 hover:text-gold">{t("Read more")} <ArrowRight className="size-3.5" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <img src={aboutImg} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="relative container-luxe py-28 text-center text-cream">
          <div className="eyebrow text-gold">{t("Leasing & Investment")}</div>
          <h2 className="mt-4 font-display text-5xl md:text-6xl max-w-3xl mx-auto text-balance">{t("Be part of the next chapter of the city.")}</h2>
          <p className="mt-6 max-w-xl mx-auto text-cream/75">{t("Speak with our team about retail leasing, residential reservations, and long-term investment opportunities at Vinex Park.")}</p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 bg-gold text-charcoal px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-gold-soft transition-all">
            {t("Contact our team")} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
