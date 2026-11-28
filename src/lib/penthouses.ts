// Source: Vinex Park penthouse cards ("Penthouse me pishinë", VinexPark2025).
// Only facts printed on the cards: type, area and floor. No block or room count is stated.
import tipi7 from "@/assets/penthouse-tipi-7.webp";
import tipi3 from "@/assets/penthouse-tipi-3.webp";

export type Penthouse = { slug: string; name: string; area: string; floor: number; image: string };

export const penthouses: Penthouse[] = [
  { slug: "penthouse-tipi-7", name: "Tipi 7", area: "287.10", floor: 10, image: tipi7 },
  { slug: "penthouse-tipi-3", name: "Tipi 3", area: "215.47", floor: 10, image: tipi3 },
];

export const getPenthouse = (slug: string) => penthouses.find((p) => p.slug === slug);
