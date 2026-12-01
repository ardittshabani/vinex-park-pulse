// Source: Vinex Park Katalogu 2026. Prices are not published in the catalog.
// Block 2 floors (1 – 9) confirmed by the Vinex team, December 2026.
export type Unit = {
  slug: string;
  block: "Block 1" | "Block 2";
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
];

export const sharedFeatures = [
  "Individual heat pump per residence",
  "Waste lift on every floor",
  "City park integrated on-site",
  "Shopping centre within the complex",
];

export const getUnit = (slug: string) => units.find((u) => u.slug === slug);
