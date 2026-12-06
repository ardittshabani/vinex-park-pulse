// Schematic floor plate for Block 2, derived from the developer's site-plan coordinates
// (PLATE_BLOCKS[2] in block1-plate.ts). Rotated 90° CCW; double-loaded corridor layout
// matching Block 3's visual structure: T3 and T1 face the exterior (y=128–430), T2 faces
// the stairwell side (y=510–803), with a corridor strip at y=430–510 between them.
// Unit widths are proportional to real floor areas: T1=103.69 m², T2=131.27 m², T3=99.08 m².
// Stairwell bump-outs (y=803–954) and lobby recess (y=0–128) remain from the site-plan outline.
// Rotation formula: (x, y) → (2198 − y, x). Not to scale.

export const B2_VIEWBOX = "-12 -12 2222 1024";

/** Block 2 outline: lobby recess at bottom + main body + stairwell bump-outs at top. */
export const B2_BLOCK =
  "2198,128 2198,1000 2116,1000 2105,803 1675,803 1662,884 1419,884 1407,803 1232,803 1221,954 907,954 896,803 0,803 0,128 653,128 664,0 1314,0 1326,128";

/** One polygon per Block 2 apartment type, keyed by type number.
 *  T3 and T1 sit on the lower (exterior-facing) side, y=128–430.
 *  T2 sits on the upper (stairwell-facing) side, y=510–803.
 *  The corridor (y=430–510) and stairwell bump-outs (y=803–954) show as the building's
 *  secondary fill — the same visual language as Block 3. */
export const B2_UNITS: Record<number, string> = {
  1: "1515,128 2198,128 2198,430 1515,430",
  2: "653,510 1515,510 1515,803 653,803",
  3: "0,128 653,128 653,430 0,430",
};
