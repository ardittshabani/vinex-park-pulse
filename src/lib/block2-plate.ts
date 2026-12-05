// Schematic floor plate for Block 2, derived from the developer's site-plan coordinates
// (PLATE_BLOCKS[2] in block1-plate.ts). Scaled to 1000 units wide; y grows downward.
// Block 2 is a narrow vertical building: Tipi 1 at the top, Tipi 2 in the middle, Tipi 3 at
// the bottom. The left-side lobby bump-out falls in Tipi 2's zone. Not to scale.

export const B2_VIEWBOX = "-12 -12 1024 2222";

/** Block 2 outline (all three types plus shared corridor). */
export const B2_BLOCK =
  "128,0 1000,0 1000,82 803,93 803,523 884,536 884,779 803,791 803,966 954,977 954,1291 803,1302 803,2198 128,2198 128,1545 0,1534 0,884 128,872";

/** One polygon per Block 2 apartment type, keyed by type number. */
export const B2_UNITS: Record<number, string> = {
  1: "128,0 1000,0 1000,82 803,93 803,523 884,536 884,683 128,683",
  2: "128,683 884,683 884,779 803,791 803,966 954,977 954,1291 803,1302 803,1545 128,1545 0,1534 0,884 128,872",
  3: "128,1545 803,1545 803,1616 884,1629 884,1885 803,1896 803,2198 128,2198",
};
