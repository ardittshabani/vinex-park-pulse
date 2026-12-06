// Schematic floor plate for Block 2, derived from the developer's site-plan coordinates
// (PLATE_BLOCKS[2] in block1-plate.ts). Rotated 90° CCW so the building is landscape.
// Building body: y=128–803. Corridor strip: y=700–803 (connects the stairwell bump-outs).
// Unit widths are proportional to their floor areas: T1=103.69 m², T2=131.27 m², T3=99.08 m².
// T3 is on the left (x=0–653), T2 in the middle (x=653–1515), T1 on the right (x=1515–2198).
// Rotation formula: (x, y) → (2198 − y, x). Not to scale.

export const B2_VIEWBOX = "-12 -12 2222 1024";

/** Block 2 outline: apartment zone + corridor + stairwell bump-outs + lobby recess. */
export const B2_BLOCK =
  "2198,128 2198,1000 2116,1000 2105,803 1675,803 1662,884 1419,884 1407,803 1232,803 1221,954 907,954 896,803 0,803 0,128 653,128 664,0 1314,0 1326,128";

/** One polygon per Block 2 apartment type, keyed by type number.
 *  Units occupy y=128–700; the corridor (y=700–803) and stairwells (y=803–954) show as
 *  the building's secondary fill between/above the unit polygons. */
export const B2_UNITS: Record<number, string> = {
  1: "1515,128 2198,128 2198,700 1515,700",
  2: "653,700 653,128 664,0 1314,0 1326,128 1515,128 1515,700",
  3: "0,128 653,128 653,700 0,700",
};
