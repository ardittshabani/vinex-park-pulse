import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { units } from "@/lib/units";
import { PLATE_BLOCK, PLATE_RING, PLATE_UNITS, PLATE_VIEWBOX } from "@/lib/block1-plate";

/**
 * "Choose your apartment" for Block 1: the seven types on the floor plate, traced from the
 * catalogue's position diagrams. Choosing a type shows its catalogue facts and links to its
 * floor plan and to a price request that names the unit. Every type repeats on floors 1 to 9.
 *
 * Plain SVG and HTML: no WebGL, nothing to load. The polygons are real buttons (keyboard and
 * screen readers), mirrored by a row of type buttons below the plan for small screens.
 */

const BLOCK1 = units.filter((u) => u.block === "Block 1");

const centroid = (points: string) => {
  const p = points.split(" ").map((xy) => xy.split(",").map(Number));
  return [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
};

const CSS = `
.sel-unit { fill: var(--gold-soft); stroke: var(--espresso); stroke-width: 1.2; vector-effect: non-scaling-stroke; cursor: pointer; transition: fill .25s ease; }
.sel-unit:hover { fill: color-mix(in oklab, var(--gold) 45%, var(--gold-soft)); }
.sel-unit[aria-pressed="true"] { fill: var(--gold); }
.sel-unit:focus { outline: none; }
.sel-unit:focus-visible { stroke: var(--espresso); stroke-width: 3; }
.sel-label { fill: var(--espresso); font-size: 15px; font-weight: 500; pointer-events: none; }
`;

export function BlockSelector() {
  const { t } = useT();
  const [picked, setPicked] = useState<string | null>(null);
  const unit = BLOCK1.find((u) => u.slug === picked);

  return (
    <section className="container-luxe section-y">
      <style>{CSS}</style>
      <div className="grid lg:grid-cols-12 gap-x-16 gap-y-8 items-start">
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
          <h2 className="text-4xl md:text-5xl text-balance">
            {t("Choose your apartment in Block 1.")}
          </h2>
          <p className="mt-5 max-w-sm text-foreground/70 leading-relaxed">
            {t("Tap a type on the floor plan. Each type repeats on floors 1 to 9.")}
          </p>
        </div>

        {/* Details of the chosen type: beside the plan on wide screens, below it on phones */}
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2 order-3 lg:order-none">
          <div className="border-t border-foreground/15 pt-6 min-h-[13rem]" aria-live="polite">
            {unit ? (
              <>
                <div className="text-sm text-foreground/75">{t("Block 1")}</div>
                <div className="mt-1 font-display text-3xl">{unit.name}</div>
                <dl className="mt-5 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <dt className="text-foreground/75">{t("Rooms")}</dt>
                    <dd className="mt-1">{t(`${unit.bedrooms}-bedroom`)}</dd>
                  </div>
                  <div>
                    <dt className="text-foreground/75">{t("Area")}</dt>
                    <dd className="mt-1 mono-stat">{unit.area} m²</dd>
                  </div>
                  <div>
                    <dt className="text-foreground/75">{t("Floors")}</dt>
                    <dd className="mt-1 mono-stat">{unit.floors}</dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/residences/$slug"
                    params={{ slug: unit.slug }}
                    className="btn-ghost sm:w-auto"
                  >
                    {t("View details")}
                  </Link>
                  <Link to="/contact" search={{ unit: unit.slug }} className="btn-solid sm:w-auto">
                    {t("Request price")} <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-foreground/70">
                {t("Choose a type on the plan to see its size and floors.")}
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2 order-2 lg:order-none">
          <figure>
            <svg
              viewBox={PLATE_VIEWBOX}
              className="w-full h-auto"
              role="group"
              aria-label={t("Block 1 floor plan")}
            >
              {/* Context: the building ring, as drawn in the catalogue */}
              {PLATE_RING.map((points, i) => (
                <polygon
                  key={i}
                  points={points}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity={0.25}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <polygon
                points={PLATE_BLOCK}
                fill="var(--secondary)"
                stroke="var(--espresso)"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
              {BLOCK1.map((u) => {
                const n = Number(u.name.replace(/\D/g, ""));
                const points = PLATE_UNITS[n];
                const [cx, cy] = centroid(points);
                const on = picked === u.slug;
                return (
                  <g key={u.slug}>
                    <polygon
                      className="sel-unit"
                      points={points}
                      role="button"
                      tabIndex={0}
                      aria-pressed={on}
                      aria-label={`${t("Block 1")} · ${u.name}, ${u.area} m²`}
                      onClick={() => setPicked(on ? null : u.slug)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPicked(on ? null : u.slug);
                        }
                      }}
                    />
                    <text className="sel-label" x={cx} y={cy + 5} textAnchor="middle">
                      {n}
                    </text>
                  </g>
                );
              })}
            </svg>
            <figcaption className="mt-4 text-xs text-foreground/75">
              {t("Based on the catalogue's position diagrams. Diagram, not to scale.")}
            </figcaption>
          </figure>

          {/* The same choice as a row of buttons, easier to hit on a phone. Outside the figure:
              a global rule styles figure > div as a photo card. */}
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={t("Apartment types")}>
            {BLOCK1.map((u) => {
              const on = picked === u.slug;
              return (
                <button
                  key={u.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPicked(on ? null : u.slug)}
                  className={`min-h-10 px-3.5 text-sm border transition-colors ${
                    on
                      ? "bg-foreground text-background border-foreground"
                      : "border-foreground/25 hover:border-foreground/60"
                  }`}
                >
                  {u.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
