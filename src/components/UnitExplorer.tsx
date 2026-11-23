import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import { useT } from "@/lib/i18n";
import { getPlan } from "@/lib/floorplans";
import { units, type Unit } from "@/lib/units";

type Beds = "all" | 1 | 2 | 3;
type BlockFilter = "all" | Unit["block"];
type Sort = "default" | "area-asc" | "area-desc";

const BED_FILTERS: { id: Beds; label: string }[] = [
  { id: "all", label: "All units" },
  { id: 1, label: "1 BR" },
  { id: 2, label: "2 BR" },
  { id: 3, label: "3 BR" },
];
const BLOCK_FILTERS: { id: BlockFilter; label: string }[] = [
  { id: "all", label: "All blocks" },
  { id: "Block 1", label: "Block 1" },
  { id: "Block 2", label: "Block 2" },
];

const chip = (active: boolean) =>
  `px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${
    active ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"
  }`;

/** Unit explorer: filter by bedrooms and block, sort by area, and compare two units side by side. */
export function UnitExplorer() {
  const { t } = useT();
  const [beds, setBeds] = useState<Beds>("all");
  const [block, setBlock] = useState<BlockFilter>("all");
  const [sort, setSort] = useState<Sort>("default");
  const [picked, setPicked] = useState<string[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  // Bring the comparison into view once two units are chosen (on phones it sits far below the grid).
  useEffect(() => {
    if (picked.length === 2) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [picked]);

  const list = useMemo(() => {
    const out = units.filter((u) => (beds === "all" || u.bedrooms === beds) && (block === "all" || u.block === block));
    if (sort === "area-asc") out.sort((a, b) => parseFloat(a.area) - parseFloat(b.area));
    if (sort === "area-desc") out.sort((a, b) => parseFloat(b.area) - parseFloat(a.area));
    return out;
  }, [beds, block, sort]);

  const toggle = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug].slice(-2)));

  const [a, b] = picked.map((s) => units.find((u) => u.slug === s)).filter(Boolean) as Unit[];

  return (
    <section className="border-y border-foreground/10 bg-secondary/50">
      <div className="container-luxe section-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="eyebrow">{t("Unit explorer")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl">{t("Find the right home.")}</h2>
          </div>
          <div className="text-xs text-foreground/55 mono-stat" aria-live="polite">
            {list.length} {t("units shown")}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("Rooms")}>
            {BED_FILTERS.map((f) => (
              <button key={String(f.id)} type="button" aria-pressed={beds === f.id} onClick={() => setBeds(f.id)} className={chip(beds === f.id)}>
                {t(f.label)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("Block")}>
            {BLOCK_FILTERS.map((f) => (
              <button key={f.id} type="button" aria-pressed={block === f.id} onClick={() => setBlock(f.id)} className={chip(block === f.id)}>
                {t(f.label)}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-foreground/60">
            {t("Sort by")}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-transparent border border-foreground/20 px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-foreground focus:outline-none focus:border-foreground"
            >
              <option value="default">{t("Default order")}</option>
              <option value="area-asc">{t("Area: small to large")}</option>
              <option value="area-desc">{t("Area: large to small")}</option>
            </select>
          </label>
        </div>

        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((u) => {
            const plan = getPlan(u.slug, "furnished");
            const selected = picked.includes(u.slug);
            return (
              <li key={u.slug} className={`bg-background border transition-colors ${selected ? "border-foreground" : "border-foreground/10"}`}>
                <Link to="/residences/$slug" params={{ slug: u.slug }} className="block bg-white p-4 group">
                  {plan && (
                    <img
                      src={plan}
                      alt={`${t("Floor plan")} — ${t(u.block)} · ${u.name}`}
                      loading="lazy"
                      className="mx-auto h-48 w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </Link>
                <div className="p-5">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/55">{t(u.block)}</div>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl">{u.name}</h3>
                    <span className="mono-stat text-sm">{u.area} m²</span>
                  </div>
                  <p className="mt-1 text-sm text-foreground/70">{t(`${u.bedrooms}-bedroom`)}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <Link
                      to="/residences/$slug"
                      params={{ slug: u.slug }}
                      className="text-[11px] uppercase tracking-[0.18em] text-stone-warm hover:text-foreground inline-flex items-center gap-1"
                    >
                      {t("View details")} <ArrowRight className="size-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggle(u.slug)}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                        selected ? "bg-foreground text-background border-foreground" : "border-foreground/25 hover:border-foreground/60"
                      }`}
                    >
                      {selected && <Check className="size-3" />}
                      {t("Compare")}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {list.length === 0 && <p className="mt-10 text-foreground/60">{t("No units match these filters.")}</p>}

        {picked.length > 0 && (
          <div ref={panelRef} className="mt-12 border border-foreground/15 bg-background p-5 md:p-8 scroll-mt-24" aria-live="polite">
            <div className="flex items-center justify-between gap-4">
              <div className="eyebrow">{t("Compare units")}</div>
              <button type="button" onClick={() => setPicked([])} className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-foreground/60 hover:text-foreground">
                <X className="size-3" /> {t("Clear")}
              </button>
            </div>
            {!b ? (
              <p className="mt-5 text-foreground/70">{t("Select one more unit to compare.")}</p>
            ) : (
              <CompareTable a={a} b={b} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function CompareTable({ a, b }: { a: Unit; b: Unit }) {
  const { t } = useT();
  const diff = parseFloat(b.area) - parseFloat(a.area);
  const diffText = `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${Math.abs(diff).toFixed(2)} m²`;
  const rows: { label: string; va: string; vb: string }[] = [
    { label: t("Block"), va: t(a.block), vb: t(b.block) },
    { label: t("Rooms"), va: t(`${a.bedrooms}-bedroom`), vb: t(`${b.bedrooms}-bedroom`) },
    { label: t("Area"), va: `${a.area} m²`, vb: `${b.area} m²` },
    { label: t("Floors"), va: a.floors ?? t("On request"), vb: b.floors ?? t("On request") },
  ];
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead>
          <tr className="align-bottom">
            <th className="w-1/4 pb-4" />
            {[a, b].map((u) => (
              <th key={u.slug} className="pb-4 pr-4 font-normal">
                <Link to="/residences/$slug" params={{ slug: u.slug }} className="block bg-white p-3 border border-foreground/10">
                  {getPlan(u.slug, "furnished") && (
                    <img src={getPlan(u.slug, "furnished")} alt="" className="mx-auto h-40 w-full object-contain" />
                  )}
                </Link>
                <div className="mt-3 font-display text-xl">
                  {t(u.block)} · {u.name}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-foreground/10">
              <th scope="row" className="py-3 pr-4 font-normal text-foreground/60">{r.label}</th>
              <td className="py-3 pr-4 mono-stat">{r.va}</td>
              <td className="py-3 pr-4 mono-stat">{r.vb}</td>
            </tr>
          ))}
          <tr className="border-t border-foreground/10">
            <th scope="row" className="py-3 pr-4 font-normal text-foreground/60">{t("Difference")}</th>
            <td colSpan={2} className="py-3 mono-stat">
              {t(b.block)} · {b.name} {t("vs")} {t(a.block)} · {a.name}: {diffText}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
