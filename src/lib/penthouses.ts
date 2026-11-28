// Source: Vinex Park penthouse cards ("Penthouse me pishinë", VinexPark2025).
// Only facts printed on the cards: type, area and floor. No block or room count is stated.
export type Penthouse = { slug: string; name: string; area: string; floor: number };

export const penthouses: Penthouse[] = [
  { slug: "penthouse-tipi-7", name: "Tipi 7", area: "287.10", floor: 10 },
  { slug: "penthouse-tipi-3", name: "Tipi 3", area: "215.47", floor: 10 },
];

export const getPenthouse = (slug: string) => penthouses.find((p) => p.slug === slug);
