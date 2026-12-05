import { z } from "zod";
import { units } from "@/lib/units";
import { penthouses } from "@/lib/penthouses";

/**
 * Read-only tools the assistant can call. They answer only from the site's own data,
 * so the model never has to guess unit facts.
 */
export const TOOL_DEFINITIONS = [
  {
    type: "function" as const,
    name: "find_units",
    description:
      "List Vinex Park apartment types and penthouses, optionally filtered. Returns name, block, bedrooms (null for penthouses, not published), area in m², floors, page path and price-request path.",
    parameters: {
      type: "object",
      properties: {
        bedrooms: { type: "integer", enum: [1, 2, 3], description: "Number of bedrooms." },
        block: { type: "string", enum: ["Block 1", "Block 2", "Block 3"] },
        type_number: { type: "integer", minimum: 1, maximum: 7, description: 'The "Tipi"/"Type" number, e.g. 3 for Tipi 3.' },
        min_area: { type: "number", description: "Minimum area in m²." },
        max_area: { type: "number", description: "Maximum area in m²." },
        penthouses: {
          type: "string",
          enum: ["include", "exclude", "only"],
          description: "Whether to include penthouses. Defaults to include.",
        },
      },
      additionalProperties: false,
    },
    strict: false,
  },
  {
    type: "function" as const,
    name: "contact_info",
    description: "Contact details for the Vinex Park sales team, plus the contact page and a WhatsApp link.",
    parameters: { type: "object", properties: {}, additionalProperties: false },
    strict: false,
  },
];

export const TOOL_NAMES = ["find_units", "contact_info"] as const;
export type ToolName = (typeof TOOL_NAMES)[number];

const findUnitsArgs = z
  .object({
    bedrooms: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    block: z.enum(["Block 1", "Block 2", "Block 3"]).optional(),
    type_number: z.number().int().min(1).max(7).optional(),
    min_area: z.number().nonnegative().optional(),
    max_area: z.number().positive().optional(),
    penthouses: z.enum(["include", "exclude", "only"]).optional(),
  })
  .strict();

type UnitResult = {
  slug: string;
  name: string;
  kind: "apartment" | "penthouse";
  block: string;
  bedrooms: number | null;
  area_m2: number;
  floors: string | null;
  pool: boolean;
  page: string;
  price_request: string;
};

export type ToolContext = { lang?: "en" | "sq" };

const blockLabel = (block: string, lang: ToolContext["lang"]) => (lang === "sq" ? block.replace("Block", "Blloku") : block);

function allUnits(lang?: ToolContext["lang"]): UnitResult[] {
  return [
    ...units.map((u) => ({
      slug: u.slug,
      name: u.name,
      kind: "apartment" as const,
      block: blockLabel(u.block, lang),
      bedrooms: u.bedrooms,
      area_m2: parseFloat(u.area),
      floors: u.floors,
      pool: false,
      page: `/residences/${u.slug}`,
      price_request: `/contact?unit=${u.slug}`,
    })),
    ...penthouses.map((p) => ({
      slug: p.slug,
      name: `Penthouse ${p.name}`,
      kind: "penthouse" as const,
      block: blockLabel(p.block, lang),
      bedrooms: null,
      area_m2: parseFloat(p.area),
      floors: String(p.floor),
      pool: true,
      page: `/residences/${p.slug}`,
      price_request: `/contact?unit=${p.slug}`,
    })),
  ];
}

export function findUnits(args: z.infer<typeof findUnitsArgs>, lang?: ToolContext["lang"]): UnitResult[] {
  const mode = args.penthouses ?? "include";
  const wantedBlock = args.block ? blockLabel(args.block, lang) : undefined;
  return allUnits(lang).filter((u) => {
    if (mode === "exclude" && u.kind === "penthouse") return false;
    if (mode === "only" && u.kind !== "penthouse") return false;
    // Penthouse bedroom counts are not published, so a bedroom filter never matches them.
    if (args.bedrooms !== undefined && u.bedrooms !== args.bedrooms) return false;
    if (wantedBlock && u.block !== wantedBlock) return false;
    if (args.type_number !== undefined && !u.name.endsWith(`Tipi ${args.type_number}`)) return false;
    if (args.min_area !== undefined && u.area_m2 < args.min_area) return false;
    if (args.max_area !== undefined && u.area_m2 > args.max_area) return false;
    return true;
  });
}

export function contactInfo() {
  return {
    manager: { phone: "+383 44 874 177", whatsapp: "https://wa.me/38344874177" },
    architect: { phone: "+383 44 638 508" },
    construction_engineer: { name: "Labi", phone: "+383 45 270 856" },
    email: "vinexshpk@gmail.com",
    address: "Rr. Preshevës, 61000 Viti, Kosovo",
    contact_page: "/contact",
  };
}

/** Runs a tool call and returns its JSON output. Never throws: bad input becomes an error object. */
export function runTool(name: string, rawArgs: string, ctx: ToolContext = {}): string {
  let parsed: unknown = {};
  try {
    parsed = rawArgs.trim() ? JSON.parse(rawArgs) : {};
  } catch {
    return JSON.stringify({ error: "invalid_arguments" });
  }
  if (name === "find_units") {
    const args = findUnitsArgs.safeParse(parsed);
    if (!args.success) return JSON.stringify({ error: "invalid_arguments" });
    const results = findUnits(args.data, ctx.lang);
    return JSON.stringify({ count: results.length, units: results });
  }
  if (name === "contact_info") return JSON.stringify(contactInfo());
  return JSON.stringify({ error: "unknown_tool" });
}
