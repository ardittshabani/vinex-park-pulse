import type { LucideIcon } from "lucide-react";
import { MapPin, Trees, ShoppingBag, Car, Thermometer, ArrowUpFromLine, Sun } from "lucide-react";
import { useT } from "@/lib/i18n";

/** Reasons to choose Vinex Park. Only facts already stated on the site. */
const reasons: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: MapPin, title: "In the centre of Viti", body: "Rr. Preshevës, 61000 Viti, Kosovo." },
  { icon: Trees, title: "City park on site", body: "Parku i Qytetit is part of the project as a public green space." },
  { icon: ShoppingBag, title: "Integrated shopping centre", body: "Qendra Tregtare is built into the same development as the residences." },
  { icon: Car, title: "Underground parking", body: "Parking below the buildings, keeping the ground level open." },
  { icon: Thermometer, title: "Individual heat pump", body: "Every residence has its own heat pump for heating and cooling." },
  { icon: ArrowUpFromLine, title: "Waste lift on every floor", body: "Waste is taken away from each floor, without carrying it through the building." },
  { icon: Sun, title: "Rooftop terrace", body: "A rooftop terrace is part of the project." },
];

export function WhyVinex() {
  const { t } = useT();
  return (
    <section className="border-t border-foreground/10 bg-secondary/40">
      <div className="container-luxe section-y">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="eyebrow">{t("Why Vinex Park")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Reasons to choose Vinex Park.")}</h2>
          </div>
          <p className="lg:col-span-5 text-foreground/70 max-w-md">
            {t("A central location in Viti, with the park, shops and parking built in, and the everyday comforts designed into every home.")}
          </p>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10 border border-foreground/10">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              className={`bg-background p-7 md:p-8 hover-lift hover:bg-card ${i === reasons.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <r.icon className="size-5 text-stone-warm" aria-hidden />
              <h3 className="mt-6 font-display text-2xl">{t(r.title)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{t(r.body)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
