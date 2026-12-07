import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import { useT } from "@/lib/i18n";
import { getPlan } from "@/lib/floorplans";
import { units, type Unit } from "@/lib/units";
import { penthouses } from "@/lib/penthouses";

type Beds = "all" | 1 | 2 | 3 | "penthouse";
type BlockFilter = "all" | Unit["block"];
type Sort = "default" | "area-asc" | "area-desc";

/**
 * One card in the explorer: a catalogue unit or a penthouse. Penthouses belong to Block 1;
 * their room count is not stated, so `bedrooms` is null for them.
 */
type Item = {
  slug: string;
  kind: "unit" | "penthouse";
  block: Unit["block"] | null;
  bedrooms: Unit["bedrooms"] | null;
  /** Translation key shown above the name: "Block 1", "Block 2", "Block 3" or "Penthouse". */
  category: string;
  name: string;
  area: string;
  floors: string | null;
  plan?: string;
};

const ITEMS: Item[] = [
  ...units.map((u) => ({
    slug: u.slug,
    kind: "unit" as const,
    block: u.block,
    bedrooms: u.bedrooms,
    category: u.block,
    name: u.name,
    area: u.area,
    floors: u.floors,
    plan: getPlan(u.slug, "furnished"),
  })),
  ...penthouses.map((p) => ({
    slug: p.slug,
    kind: "penthouse" as const,
    block: p.block,
    bedrooms: null,
    category: "Penthouse",
    name: p.name,
    area: p.area,
    floors: String(p.floor),
    plan: p.image,
  })),
];

const BED_FILTERS: { id: Beds; label: string }[] = [
  { id: "all", label: "All units" },
  { id: 1, label: "1 BR" },
  { id: 2, label: "2 BR" },
  { id: 3, label: "3 BR" },
  { id: "penthouse", label: "Penthouse" },
];
const BLOCK_FILTERS: { id: BlockFilter; label: string }[] = [
  { id: "all", label: "All blocks" },
  { id: "Block 1", label: "Block 1" },
  { id: "Block 2", label: "Block 2" },
  { id: "Block 3", label: "Block 3" },
];

const chip = (active: boolean) =>
  `min-h-11 px-4 text-xs uppercase tracking-[0.18em] border transition-all ${
    active ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"
  }`;

/** Every item, unit or penthouse, opens its own detail page. */
function ItemLink({ item, className, children }: { item: Item; className?: string; children: ReactNode }) {
  return (
    <Link to="/residences/$slug" params={{ slug: item.slug }} className={className}>
      {children}
    </Link>
  );
}

/** "Block 1" for units, "Block 1 · Penthouse" for penthouses. */
function useCategoryLabel() {
  const { t } = useT();
  return (i: Item) => (i.kind === "penthouse" && i.block ? `${t(i.block)} · ${t(i.category)}` : t(i.category));
}

function useRoomsLabel() {
  const { t } = useT();
  return (i: Item) => (i.kind === "penthouse" ? t("With pool") : t(`${i.bedrooms}-bedroom`));
}

/** Unit explorer: filter by bedrooms, penthouse and block, sort by area, and compare two units side by side. */
export function UnitExplorer() {
  const { t } = useT();
  const roomsLabel = useRoomsLabel();
  const categoryLabel = useCategoryLabel();
  const [beds, setBeds] = useState<Beds>("all");
  const [block, setBlock] = useState<BlockFilter>("all");
  const [sort, setSort] = useState<Sort>("default");
  const [picked, setPicked] = useState<string[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  // Bring the comparison into view once two units are chosen (on phones it sits far below the grid).
  useEffect(() => {
    if (picked.length === 2) panelRef.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  }, [picked]);

  const list = useMemo(() => {
    const out = ITEMS.filter((i) => {
      const matchBeds = beds === "all" || (beds === "penthouse" ? i.kind === "penthouse" : i.bedrooms === beds);
      const matchBlock = block === "all" || i.block === block;
      return matchBeds && matchBlock;
    });
    if (sort === "area-asc") out.sort((a, b) => parseFloat(a.area) - parseFloat(b.area));
    if (sort === "area-desc") out.sort((a, b) => parseFloat(b.area) - parseFloat(a.area));
    return out;
  }, [beds, block, sort]);

  const toggle = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug].slice(-2)));

  const [a, b] = picked.map((s) => ITEMS.find((i) => i.slug === s)).filter(Boolean) as Item[];

  return (
    <section className="border-y border-foreground/10 bg-secondary/50">
      <div className="container-luxe section-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="eyebrow">{t("Unit explorer")}</div>
            <h2 className="mt-4 text-4xl md:text-5xl">{t("Find the right home.")}</h2>
          </div>
          <div className="text-xs text-foreground/75 mono-stat" aria-live="polite">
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
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-foreground/75">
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
            const selected = picked.includes(u.slug);
            return (
              <li key={u.slug} className={`bg-background border transition-colors ${selected ? "border-foreground" : "border-foreground/10"}`}>
                <ItemLink item={u} className="block bg-white p-4 group">
                  {u.plan && (
                    <img
                      src={u.plan}
                      alt={`${t("Floor plan")} — ${categoryLabel(u)} · ${u.name}`}
                      loading="lazy"
                      className="mx-auto h-48 w-full object-contain"
                    />
                  )}
                </ItemLink>
                <div className="p-5">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-foreground/75">{categoryLabel(u)}</div>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl">{u.name}</h3>
                    <span className="mono-stat text-sm">{u.area} m²</span>
                  </div>
                  <p className="mt-1 text-sm text-foreground/70">
                    {roomsLabel(u)}
                    {u.kind === "penthouse" && ` · ${t("Floor")} ${u.floors}`}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <ItemLink
                      item={u}
                      className="min-h-11 text-xs uppercase tracking-[0.18em] text-stone-warm hover:text-foreground inline-flex items-center gap-1"
                    >
                      {t("View details")} <ArrowRight className="size-3" />
                    </ItemLink>
                    <Link
                      to="/contact"
                      search={{ unit: u.slug }}
                      aria-label={`${t("Request price")}: ${u.name}, ${u.area} m²`}
                      className="min-h-11 text-xs uppercase tracking-[0.18em] text-foreground/75 hover:text-foreground underline underline-offset-4 decoration-foreground/30 inline-flex items-center"
                    >
                      {t("Request price")}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggle(u.slug)}
                      aria-pressed={selected}
                      className={`min-h-11 inline-flex items-center gap-1.5 border px-3.5 text-[11px] uppercase tracking-[0.16em] transition-colors ${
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
              <button type="button" onClick={() => setPicked([])} className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-foreground/75 hover:text-foreground">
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

function CompareTable({ a, b }: { a: Item; b: Item }) {
  const { t } = useT();
  const roomsLabel = useRoomsLabel();
  const categoryLabel = useCategoryLabel();
  const diff = parseFloat(b.area) - parseFloat(a.area);
  const diffText = `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${Math.abs(diff).toFixed(2)} m²`;
  const rows: { label: string; va: string; vb: string }[] = [
    { label: t("Category"), va: categoryLabel(a), vb: categoryLabel(b) },
    // Penthouse room counts are not stated on their cards, so the table shows a dash there.
    { label: t("Rooms"), va: a.kind === "penthouse" ? "—" : roomsLabel(a), vb: b.kind === "penthouse" ? "—" : roomsLabel(b) },
    { label: t("Area"), va: `${a.area} m²`, vb: `${b.area} m²` },
    { label: t("Floors"), va: a.floors ?? t("To be confirmed"), vb: b.floors ?? t("To be confirmed") },
  ];
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead>
          <tr className="align-bottom">
            <th className="w-1/4 pb-4" />
            {[a, b].map((u) => (
              <th key={u.slug} className="pb-4 pr-4 font-normal">
                <ItemLink item={u} className="block bg-white p-3 border border-foreground/10">
                  {u.plan && <img src={u.plan} alt="" className="mx-auto h-40 w-full object-contain" />}
                </ItemLink>
                <div className="mt-3 font-display text-xl">
                  {categoryLabel(u)} · {u.name}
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
              {categoryLabel(b)} · {b.name} {t("vs")} {categoryLabel(a)} · {a.name}: {diffText}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
