import { createFileRoute } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import aboutImg from "@/assets/about-architecture.jpg";
import heroImg from "@/assets/hero-complex.jpg";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vinex Park" },
      { name: "description", content: "The vision, the developer, and the timeline behind Vinex Park." },
      { property: "og:title", content: "About Vinex Park" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const milestones = [
  { year: "2023", title: "Vision & masterplan", text: "Concept approved, master architects selected." },
  { year: "2024", title: "Groundbreaking", text: "Site preparation and Phase I foundations." },
  { year: "2025", title: "Phase I rising", text: "Residential cores and mall structure complete." },
  { year: "2026", title: "The Village opens", text: "First retail tenants and residences delivered." },
];

const values = [
  { title: "Architectural integrity", text: "Honest materials, considered proportions, designed to age beautifully." },
  { title: "Community first", text: "Public space treated with the same care as private space." },
  { title: "Built to last", text: "Engineered to international standards by a developer with a long-term view." },
];

const differentiators = [
  { title: "Integrated village concept", text: "640 residences, an open-air village mall, dining and lifestyle services — all in one walkable neighbourhood, not isolated towers or standalone retail." },
  { title: "Human-scale design", text: "Courtyards, a central plaza and pedestrian streets create genuine community life instead of anonymous high-rise corridors." },
  { title: "Proven developer pedigree", text: "Built by Vinex, one of Kosovo's most established construction groups with three decades of delivery and a reputation that outlasts market cycles." },
  { title: "Considered interiors", text: "A warm, restrained palette of oak, stone and brushed metals with high-performance acoustic and thermal insulation — not generic white-box finishes." },
  { title: "Full amenity stack on-site", text: "Underground parking, gym, spa, pool, 24/7 concierge, smart-home prewiring, sky terraces and landscaped courtyards — everything you need, downstairs." },
  { title: "Location, designed in", text: "The Prishtina-area site puts daily retail, services and transit literally at your doorstep — so your Saturday morning starts with a short walk, not a long drive." },
];

function AboutPage() {
  const { t } = useT();
  return (
    <>
      <SectionHero
        eyebrow={t("About the project")}
        title={t("Built with intention. Designed for life.")}
        subtitle={t("A long-term vision by Vinex — a developer rooted in Kosovo, building for the next generation of urban living.")}
        image={aboutImg}
      />

      <section className="container-luxe py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t("Our story")}</div>
          <h2 className="mt-4 font-display text-5xl text-balance">{t("A village, reimagined for the modern city.")}</h2>
        </div>
        <div className="lg:col-span-7 text-lg leading-relaxed text-foreground/80 space-y-5">
          <p>{t("Vinex Park was born from a simple question: what if the warmth of an old village square could meet the comfort, design and quality of a contemporary city development?")}</p>
          <p>{t("The answer is an integrated neighbourhood where residences open onto a walkable mall, where a Saturday morning at the bakery is a few steps from the door, and where children grow up in safe, generous public spaces.")}</p>
          <p>{t("Developed by Vinex — one of Kosovo's most respected construction groups — the project draws on three decades of building experience and a long-standing belief that good buildings make better communities.")}</p>
        </div>
      </section>

      <section className="bg-secondary/40 py-28">
        <div className="container-luxe">
          <div className="eyebrow">{t("Values")}</div>
          <h2 className="mt-4 font-display text-5xl">{t("What guides us.")}</h2>
          <div className="mt-14 grid md:grid-cols-3 gap-10">
            {values.map((v) => (
              <div key={v.title}>
                <span className="gold-rule" />
                <h3 className="mt-5 font-display text-2xl">{t(v.title)}</h3>
                <p className="mt-3 text-foreground/70">{t(v.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe py-28">
        <div className="eyebrow">{t("Why Vinex Park")}</div>
        <h2 className="mt-4 font-display text-5xl max-w-2xl text-balance">{t("What sets us apart from other developments.")}</h2>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {differentiators.map((d, i) => (
            <div key={d.title} className="relative">
              <div className="text-gold font-display text-4xl">0{i + 1}</div>
              <h3 className="mt-4 font-display text-xl">{t(d.title)}</h3>
              <p className="mt-2 text-foreground/70 leading-relaxed">{t(d.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-luxe py-28">
        <div className="eyebrow">{t("Timeline")}</div>
        <h2 className="mt-4 font-display text-5xl">{t("From vision to village.")}</h2>
        <div className="mt-14 relative">
          <div className="absolute left-0 right-0 top-6 h-px bg-border hidden md:block" />
          <div className="grid md:grid-cols-4 gap-12">
            {milestones.map((m) => (
              <div key={m.year} className="relative">
                <div className="size-3 bg-gold rounded-full mb-6 hidden md:block" />
                <div className="font-display text-3xl text-gold">{m.year}</div>
                <div className="mt-2 font-display text-xl">{t(m.title)}</div>
                <p className="mt-2 text-sm text-foreground/70">{t(m.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe pb-28">
        <img src={heroImg} alt="Aerial view of Vinex Park" loading="lazy" className="w-full aspect-[21/9] object-cover" />
      </section>
    </>
  );
}
