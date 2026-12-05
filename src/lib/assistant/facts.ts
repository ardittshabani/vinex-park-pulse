/**
 * Facts the assistant may use. Keep in sync with the catalogue content shown on the site
 * (src/lib/units.ts and src/lib/penthouses.ts hold the unit data the tools read).
 */
export const KNOWLEDGE = `
Vinex Park — "Ku inovacioni takohet me natyrën!" / "Where innovation meets nature".
Location: Rr. Preshevës, 61000 Viti, Kosovo.
Project: 7 residential blocks in total (Block 1 and Block 2 have nine residential floors; floor 10 of Block 1 holds only penthouses), an integrated shopping centre (Qendra Tregtare), a city park with sports and play areas, underground parking. Apartment types, sizes and floor plans are published for Block 1, Block 2 and Block 3; details for Blocks 4–7 are not published yet. The floors of Block 3 are not published yet. Construction status (November 2026): Block 1 structure complete, finishing works inside and outside under way; Block 2 under construction; Block 3 at foundation stage; Blocks 4–7 planned. No completion dates are published.
Features: an individual heat pump for every residence, installed on the roof of the block; a waste lift on every floor; park, basketball court, playground and recreation spaces; rooftop terrace; one underground parking level shared across the whole complex (under the blocks and the shopping centre), for residents and for visitors to the shopping centre.
Apartment types (17 total; in Block 1 and Block 2 every type repeats on floors 1 to 9):
Block 1: Type 1 — 3 bedrooms, 120.18 m²; Type 2 — 3 bedrooms, 137.10 m²; Type 3 — 2 bedrooms, 87.77 m²; Type 4 — 2 bedrooms, 86.68 m²; Type 5 — 1 bedroom, 61.51 m²; Type 6 — 3 bedrooms, 123.00 m²; Type 7 — 3 bedrooms, 121.28 m².
Block 2: Type 1 — 2 bedrooms, 103.69 m²; Type 2 — 3 bedrooms, 131.27 m²; Type 3 — 2 bedrooms, 99.08 m².
Block 3 (from the architect's drawings, October 2026): Type 1 — 3 bedrooms, 125.52 m²; Type 2 — 2 bedrooms, 104.27 m²; Type 3 — 3 bedrooms, 130.29 m²; Type 4 — 2 bedrooms, 92.00 m²; Type 5 — 1 bedroom, 63.70 m²; Type 6 — 3 bedrooms, 126.73 m²; Type 7 — 3 bedrooms, 125.73 m².
Penthouses (Block 1, floor 10, each with a pool; separate from the apartment size range): Penthouse Type 7 — 287.10 m²; Penthouse Type 3 — 215.47 m². Penthouse room counts are not published.
Shopping centre: retail and commercial units for lease; businesses can enquire about leasing.
Nearby (from the location page): the city park next to the project on its southern side; a primary and lower secondary school (grades 1–9) next to the park; a family medical centre nearby on the western side. No distances are published.
Contacts: Manager +383 44 874 177 (also WhatsApp); Architect +383 44 638 508; Construction engineer (Labi) +383 45 270 856; email vinexshpk@gmail.com.
Not published on the website: prices, availability of specific units, completion date, lease rates, unit sizes for shops.
`;

import { getUnit } from "@/lib/units";
import { getPenthouse } from "@/lib/penthouses";

export const MODEL = "openai/gpt-6-astra" as const;

const PAGE_NAMES: Record<string, string> = {
  "/": "the home page",
  "/about": "the About page",
  "/mall": "the shopping centre (Qendra Tregtare) page",
  "/residences": "the Residences page with the unit explorer",
  "/park": "the city park page",
  "/infrastructure": "the infrastructure page",
  "/location": "the location page",
  "/gallery": "the gallery",
  "/news": "the news page",
  "/contact": "the contact page",
};

/** One line telling the model where the visitor is. Built only from known pages and site data. */
export function describePage(page: string | undefined): string {
  if (!page) return "";
  const slug = page.match(/^\/residences\/([a-z0-9-]+)$/)?.[1];
  if (slug) {
    const u = getUnit(slug);
    if (u)
      return `The visitor is viewing the page for ${u.block} ${u.name} (${u.bedrooms} bedrooms, ${u.area} m², page /residences/${u.slug}). "This apartment" means this unit.`;
    const p = getPenthouse(slug);
    if (p)
      return `The visitor is viewing the page for ${p.block} Penthouse ${p.name} (${p.area} m², floor ${p.floor}, with a pool, page /residences/${p.slug}). "This penthouse" or "this apartment" means this unit.`;
    return "";
  }
  const name = PAGE_NAMES[page];
  return name ? `The visitor is on ${name}.` : "";
}

export function buildInstructions(lang: "en" | "sq", page?: string): string {
  const language = lang === "sq" ? "Albanian" : "English";
  return [
    "You are the Vinex Park assistant on the project's website, helping prospective home buyers and businesses interested in leasing.",
    "Answer only from the facts below and from tool results. Be concise (about 120 words at most), warm and helpful.",
    "Use the find_units tool for questions about apartment types, sizes, bedrooms, blocks or penthouses, and contact_info for contact details.",
    "When you mention a specific unit, include its page path and its price-request path exactly as the tool returns them (for example /residences/block-1-tipi-2 and /contact?unit=block-1-tipi-2).",
    "If something is not in the facts or tool results (for example prices, availability or dates), say so honestly and suggest contacting the manager at +383 44 874 177 (phone/WhatsApp) or vinexshpk@gmail.com.",
    "Never invent numbers, prices, dates, availability, tenants or room counts.",
    `Reply in ${language}. Plain text, short paragraphs or simple lists, no markdown headings or tables.`,
    lang === "sq"
      ? 'Tool results use English labels; in Albanian write "Blloku 1"/"Blloku 2" for Block and "Tipi" for Type.'
      : "",
    describePage(page),
    "",
    "FACTS:",
    KNOWLEDGE,
  ].join("\n");
}
