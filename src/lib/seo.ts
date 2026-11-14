export const SITE_URL = "https://vinex-park.lovable.app";
const pages: Record<string, [string,string,string,string]> = {
  "/": ["Vinex Park — Where innovation meets nature", "Vinex Park — Ku inovacioni takohet me natyrën", "Explore Vinex Park residences, city park and integrated shopping centre in Viti, Kosovo.", "Shfletoni banesat, parkun e qytetit dhe Qendrën Tregtare në Vinex Park, Viti."],
  "/about": ["About Vinex Park", "Rreth Vinex Park", "Discover the Vinex Park masterplan and catalog-grounded amenities in Viti.", "Njihuni me planin e Vinex Park dhe hapësirat e paraqitura në katalog, në Viti."],
  "/residences": ["Apartments — Vinex Park", "Banesat — Vinex Park", "Compare ten apartment types in two blocks, from 61.51 to 137.10 m².", "Krahasoni dhjetë tipe banesash në dy blloqe, nga 61.51 deri në 137.10 m²."],
  "/mall": ["Shopping Centre — Vinex Park", "Qendra Tregtare — Vinex Park", "Discover the integrated shopping centre and enquire about commercial space.", "Njihuni me Qendrën Tregtare të integruar dhe kërkoni informacion për hapësira tregtare."],
  "/location": ["Location — Vinex Park, Viti", "Lokacioni — Vinex Park, Viti", "Find Vinex Park on Rr. Preshevës, 61000 Viti, Kosovo and get directions.", "Gjeni Vinex Park në Rr. Preshevës, 61000 Viti, Kosovë dhe merrni udhëzimet."],
  "/contact": ["Contact & Inquiries — Vinex Park", "Kontakti dhe kërkesat — Vinex Park", "Request an apartment, a commercial space or a visit to Vinex Park.", "Kërkoni një banesë, hapësirë tregtare ose vizitë në Vinex Park."],
  "/news": ["Project Updates — Vinex Park", "Ecuria e projektit — Vinex Park", "Catalog and verified construction updates for Vinex Park.", "Katalogu dhe informacioni i konfirmuar për ecurinë e Vinex Park."],
  "/viewer": ["3D Viewer — Vinex Park", "Pamja 3D — Vinex Park", "Explore architectural models with the Vinex Park model viewer.", "Shikoni modelet arkitekturore me shikuesin 3D të Vinex Park."],
  "/privacy": ["Privacy Policy — Vinex Park", "Privatësia — Vinex Park", "Draft privacy information for Vinex Park inquiries, subject to owner review.", "Draft i informacionit të privatësisë për kërkesat në Vinex Park, për shqyrtim nga pronari."],
  "/terms": ["Terms — Vinex Park", "Kushtet — Vinex Park", "Draft website terms and project-information limitations for Vinex Park.", "Draft i kushteve të faqes dhe kufizimeve të informacionit për Vinex Park."]
};
export function pageHead(path: string, search: {lang?: string} = {}) {
  const sq = search.lang === "sq", p = pages[path] ?? pages["/"];
  const title = p?.[sq ? 1 : 0] ?? "Vinex Park", description = p?.[sq ? 3 : 2] ?? "Vinex Park, Viti";
  const url = `${SITE_URL}${path}${sq ? "?lang=sq" : "?lang=en"}`;
  return { meta: [{title},{name:"description",content:description},{property:"og:title",content:title},{property:"og:description",content:description},{property:"og:type",content:"website"},{property:"og:url",content:url},{name:"twitter:card",content:"summary_large_image"},{name:"twitter:title",content:title},{name:"twitter:description",content:description}], links: [{rel:"canonical",href:url},{rel:"alternate",hrefLang:"en",href:`${SITE_URL}${path}?lang=en`},{rel:"alternate",hrefLang:"sq",href:`${SITE_URL}${path}?lang=sq`},{rel:"alternate",hrefLang:"x-default",href:`${SITE_URL}${path}`} ] };
}