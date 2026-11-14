import brochure from "@/assets/documents/catalog.pdf.asset.json";

export type Unit = { id: string; block: 1 | 2; typeName: string; bedrooms: number; areaM2: number; floors: number[] | null; status: "available" | "reserved" | "sold" | null; priceEur: number | null; images: { render3d: string; technicalPlan: string; keyPlan: string } };
const seed: [1 | 2, number, number, number][] = [[1,1,3,120.18],[1,2,3,137.10],[1,3,2,87.77],[1,4,2,86.68],[1,5,1,61.51],[1,6,3,123],[1,7,3,121.28],[2,1,2,103.69],[2,2,3,131.27],[2,3,2,99.08]];
export const units: Unit[] = seed.map(([block,type,bedrooms,areaM2]) => ({ id: `block-${block}-tipi-${type}`, block, typeName: `Tipi ${type}`, bedrooms, areaM2, floors: block === 1 ? [1,2,3,4,5,6,7,8,9] : null, status: null, priceEur: null, images: { render3d: `/plans/block-${block}-tipi-${type}-3d.webp`, technicalPlan: `/plans/block-${block}-tipi-${type}-technical.webp`, keyPlan: `/plans/block-${block}-tipi-${type}-key.webp` } }));
export const projectInfo = {
  name: "Vinex Park", developer: "Vinex sh.p.k.", address: "Rr. Preshevës, 61000 Viti, Kosovë", email: "vinexshpk@gmail.com",
  phones: ["+383 44 874 177", "+383 44 638 508", "+383 45 270 856"], whatsapp: "38344874177",
  socialLinks: {} as Record<string,string>, videoTourUrl: "", brochurePdfPath: "/downloads/Vinex-Park-Katalogu-2026.pdf", brochureAssetUrl: brochure.url,
  handoverDate: null as string | null,
  progressUpdates: [] as { date: string; title: {en:string;sq:string}; text: {en:string;sq:string}; image: string }[],
  nearbyPlaces: [] as { name: {en:string;sq:string}; distance: string }[],
  mapEmbed: "https://maps.google.com/maps?q=Rr.%20Preshev%C3%ABs%2C%2061000%20Viti%2C%20Kosovo&output=embed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Rr.%20Preshev%C3%ABs%2C%2061000%20Viti%2C%20Kosovo",
  referenceCoordinates: [42.327298,21.365924],
};
export const featureFlags = { showPrices: false, showAvailability: false, showProgress: false, showNearby: false, showVideoTour: false };
export function filterUnits(block: number, bedrooms: number, range: number[]) { return units.filter(u => u.block === block && (!bedrooms || u.bedrooms === bedrooms) && u.areaM2 >= (range[0] ?? 0) && u.areaM2 <= (range[1] ?? Infinity)); }
export function toggleComparison(ids: string[], id: string) { return ids.includes(id) ? ids.filter(x => x !== id) : ids.length < 3 ? [...ids,id] : ids; }
export function visiblePrice(u: Unit) { return featureFlags.showPrices && u.priceEur !== null ? u.priceEur : null; }
export function visibleStatus(u: Unit) { return featureFlags.showAvailability ? u.status : null; }