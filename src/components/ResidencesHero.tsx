import { Link } from "@tanstack/react-router";
import { getPlan } from "@/lib/floorplans";
import { getUnit } from "@/lib/units";
import { useT } from "@/lib/i18n";

// One real plan per size: 3-, 2- and 1-bedroom. Still on purpose: no motion.
const SHOWN = [
  { slug: "block-1-tipi-1", pos: "left-0 top-0 -rotate-3 z-10" },
  { slug: "block-1-tipi-3", pos: "right-0 top-[15%] rotate-2 z-20" },
  { slug: "block-1-tipi-5", pos: "left-[22%] bottom-0 -rotate-1 z-30" },
];

function PlanStack() {
  const { t } = useT();
  return (
    <div className="relative h-[500px] md:h-[650px] w-full">
      {SHOWN.map(({ slug, pos }) => {
        const unit = getUnit(slug);
        const plan = getPlan(slug, "furnished");
        if (!unit || !plan) return null;
        return (
          <Link
            key={slug}
            to="/residences/$slug"
            params={{ slug }}
            className={`absolute ${pos} w-[49%] bg-white border border-foreground/10 shadow-[0_18px_40px_-18px_rgba(20,35,25,0.35)] p-3 transition-shadow hover:shadow-[0_22px_48px_-16px_rgba(20,35,25,0.45)]`}
          >
            <img
              src={plan}
              alt={`${t("Floor plan")} — ${unit.name}`}
              className="h-[120px] md:h-[200px] w-full object-contain"
            />
            <div className="mt-2 flex flex-col md:flex-row md:items-baseline md:justify-between gap-0.5 md:gap-3 border-t border-foreground/10 pt-2">
              <span className="font-display text-base">{unit.name}</span>
              <span className="text-[11px] text-foreground/65">
                {t(`${unit.bedrooms}-bedroom`)} · <span className="mono-stat">{unit.area} m²</span>
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function ResidencesHero({
  eyebrow,
  title,
  subtitle,
  stats,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { value: string; label: string }[];
}) {
  return (
    <section className="relative w-full border-b border-foreground/10 bg-background">
      <div className="container-luxe pt-36 pb-16 md:pt-44 md:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <div className="eyebrow reveal">{eyebrow}</div>
          <h1 className="mt-5 text-5xl md:text-6xl xl:text-7xl text-balance reveal reveal-delay-1">{title}</h1>
          {subtitle && <p className="mt-6 max-w-xl text-foreground/70 text-lg reveal reveal-delay-2">{subtitle}</p>}
          {stats && stats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-foreground/15 pt-6 reveal reveal-delay-3">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-foreground/55">{s.label}</dt>
                  <dd className="mt-1 mono-stat text-xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="lg:col-span-6 reveal reveal-delay-2">
          <PlanStack />
        </div>
      </div>
    </section>
  );
}
