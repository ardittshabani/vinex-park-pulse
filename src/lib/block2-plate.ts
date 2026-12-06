// Schematic floor plate for Block 2, derived from the developer's site-plan coordinates
// (PLATE_BLOCKS[2] in block1-plate.ts). Rotated 90° CCW so the building is landscape
// (wide, like Blocks 1 and 3) rather than portrait. Tipi 1 is on the right, Tipi 3 on the left.
// Rotation formula: (x, y) → (2198 − y, x) where 2198 is the original height. Not to scale.

export const B2_VIEWBOX = "-12 -12 2222 1024";

/** Block 2 outline (all three types plus shared corridor). */
export const B2_BLOCK =
  "2198,128 2198,1000 2116,1000 2105,803 1675,803 1662,884 1419,884 1407,803 1232,803 1221,954 907,954 896,803 0,803 0,128 653,128 664,0 1314,0 1326,128";

/** One polygon per Block 2 apartment type, keyed by type number. */
export const B2_UNITS: Record<number, string> = {
  1: "2198,128 2198,1000 2116,1000 2105,803 1675,803 1662,884 1515,884 1515,128",
  2: "1515,128 1515,884 1419,884 1407,803 1232,803 1221,954 907,954 896,803 653,803 653,128 664,0 1314,0 1326,128",
  3: "653,128 653,803 582,803 569,884 313,884 302,803 0,803 0,128",
};
