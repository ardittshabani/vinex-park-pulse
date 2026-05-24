import { createFileRoute } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import heroImg from "@/assets/hero-complex.jpg";
import { Building, Hospital, GraduationCap, Car, Plane, Train } from "lucide-react";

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

const points = [
  { icon: Building, title: "City Centre", text: "8 minutes" },
  { icon: GraduationCap, title: "International School", text: "5 minutes" },
  { icon: Hospital, title: "Regional Hospital", text: "10 minutes" },
  { icon: Car, title: "Highway M2", text: "Direct access" },
  { icon: Plane, title: "Prishtina Airport", text: "15 minutes" },
  { icon: Train, title: "Public Transit", text: "On-site stop" },
];

function LocationPage() {
  return (
    <>
      <SectionHero
        eyebrow="Location"
        title="At the centre of everything."
        subtitle="Vinex Park sits where the city's main arteries meet — close to work, school, healthcare and weekend escapes."
        image={heroImg}
      />

      <section className="container-luxe py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="eyebrow">The neighbourhood</div>
            <h2 className="mt-4 font-display text-5xl text-balance">A short walk from anywhere worth being.</h2>
            <p className="mt-6 text-lg text-foreground/75">A walkable district served by major boulevards, public transit and the M2 highway — with the central plaza of Vinex Park as the natural meeting point.</p>

            <div className="mt-10 grid grid-cols-2 gap-5">
              {points.map((p) => (
                <div key={p.title} className="border-l-2 border-gold pl-4">
                  <p.icon className="size-4 text-gold" />
                  <div className="mt-2 font-display text-lg">{p.title}</div>
                  <div className="text-sm text-foreground/65">{p.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full bg-secondary overflow-hidden border border-border">
              <iframe
                title="Vinex Park map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=21.155%2C42.660%2C21.180%2C42.680&amp;layer=mapnik&amp;marker=42.670,21.167"
                className="size-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-3 text-xs text-foreground/55">Vinex Park · Prishtina, Kosovo</p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container-luxe">
          <div className="eyebrow">Getting here</div>
          <h2 className="mt-4 font-display text-4xl">Connected by design.</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-10 text-foreground/75">
            <div>
              <div className="font-display text-xl text-foreground">By car</div>
              <p className="mt-2">Direct access from the M2 highway with two dedicated entry points and ample underground parking.</p>
            </div>
            <div>
              <div className="font-display text-xl text-foreground">By transit</div>
              <p className="mt-2">A new public transit stop directly outside the complex connects to the city centre every 10 minutes.</p>
            </div>
            <div>
              <div className="font-display text-xl text-foreground">On foot</div>
              <p className="mt-2">Tree-lined pedestrian routes link Vinex Park to surrounding residential and business districts.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
