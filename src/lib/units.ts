// Source: Vinex Park Katalogu 2026. Prices are not published in the catalog.
// Block 2 floors (1 – 9) confirmed by the Vinex team, December 2026.
// Block 3: the architect's drawings (Vinex_PARK_BLLOKU_3.pdf, October 2026), the area printed
// in each sheet's title. Its floors are not stated yet.
export type Unit = {
  slug: string;
  block: "Block 1" | "Block 2" | "Block 3";
  name: string;
  bedrooms: 1 | 2 | 3;
  area: string;
  floors: string | null; // null = not stated in catalog
  /** Optional. Leave unset until real availability is known; the site shows nothing when it is missing. */
  status?: "available" | "reserved" | "sold";
};

export const units: Unit[] = [
  { slug: "block-1-tipi-1", block: "Block 1", name: "Tipi 1", bedrooms: 3, area: "120.18", floors: "1 – 9" },
  { slug: "block-1-tipi-2", block: "Block 1", name: "Tipi 2", bedrooms: 3, area: "137.10", floors: "1 – 9" },
  { slug: "block-1-tipi-3", block: "Block 1", name: "Tipi 3", bedrooms: 2, area: "87.77", floors: "1 – 9" },
  { slug: "block-1-tipi-4", block: "Block 1", name: "Tipi 4", bedrooms: 2, area: "86.68", floors: "1 – 9" },
  { slug: "block-1-tipi-5", block: "Block 1", name: "Tipi 5", bedrooms: 1, area: "61.51", floors: "1 – 9" },
  { slug: "block-1-tipi-6", block: "Block 1", name: "Tipi 6", bedrooms: 3, area: "123.00", floors: "1 – 9" },
  { slug: "block-1-tipi-7", block: "Block 1", name: "Tipi 7", bedrooms: 3, area: "121.28", floors: "1 – 9" },
  { slug: "block-2-tipi-1", block: "Block 2", name: "Tipi 1", bedrooms: 2, area: "103.69", floors: "1 – 9" },
  { slug: "block-2-tipi-2", block: "Block 2", name: "Tipi 2", bedrooms: 3, area: "131.27", floors: "1 – 9" },
  { slug: "block-2-tipi-3", block: "Block 2", name: "Tipi 3", bedrooms: 2, area: "99.08", floors: "1 – 9" },
  { slug: "block-3-tipi-1", block: "Block 3", name: "Tipi 1", bedrooms: 3, area: "125.52", floors: null },
  { slug: "block-3-tipi-2", block: "Block 3", name: "Tipi 2", bedrooms: 2, area: "104.27", floors: null },
  { slug: "block-3-tipi-3", block: "Block 3", name: "Tipi 3", bedrooms: 3, area: "130.29", floors: null },
  { slug: "block-3-tipi-4", block: "Block 3", name: "Tipi 4", bedrooms: 2, area: "92.00", floors: null },
  { slug: "block-3-tipi-5", block: "Block 3", name: "Tipi 5", bedrooms: 1, area: "63.70", floors: null },
  { slug: "block-3-tipi-6", block: "Block 3", name: "Tipi 6", bedrooms: 3, area: "126.73", floors: null },
  { slug: "block-3-tipi-7", block: "Block 3", name: "Tipi 7", bedrooms: 3, area: "125.73", floors: null },
];

export const sharedFeatures = [
  "Individual heat pump per residence",
  "Waste lift on every floor",
  "City park integrated on-site",
  "Shopping centre within the complex",
];

export const getUnit = (slug: string) => units.find((u) => u.slug === slug);
