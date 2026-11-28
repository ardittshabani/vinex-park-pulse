// Source: Vinex Park penthouse cards ("Penthouse me pishinë", VinexPark2025).
// Type, area and floor are printed on the cards; the block (Block 1) was confirmed by the team.
// No room count is stated.
import tipi7 from "@/assets/penthouse-tipi-7.webp";
import tipi3 from "@/assets/penthouse-tipi-3.webp";
import type { Unit } from "@/lib/units";

export type Penthouse = { slug: string; block: Unit["block"]; name: string; area: string; floor: number; image: string };

export const penthouses: Penthouse[] = [
  { slug: "penthouse-tipi-7", block: "Block 1", name: "Tipi 7", area: "287.10", floor: 10, image: tipi7 },
  { slug: "penthouse-tipi-3", block: "Block 1", name: "Tipi 3", area: "215.47", floor: 10, image: tipi3 },
];

export const getPenthouse = (slug: string) => penthouses.find((p) => p.slug === slug);
