// Floor plans extracted from "Vinex Park Katalogu 2026". Files are named
// `<unit slug>-<kind>.webp` (see src/lib/units.ts for slugs); Block 2 has no position diagram.
export type PlanKind = "furnished" | "technical" | "position";

const files = import.meta.glob("@/assets/floorplans/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function getPlan(slug: string, kind: PlanKind): string | undefined {
  const suffix = `/${slug}-${kind}.webp`;
  const key = Object.keys(files).find((k) => k.endsWith(suffix));
  return key ? files[key] : undefined;
}
