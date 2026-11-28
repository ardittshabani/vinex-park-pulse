import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/** Facts the assistant may use. Keep in sync with the catalog content shown on the site. */
const KNOWLEDGE = `
Vinex Park — "Ku inovacioni takohet me natyrën!" / "Where innovation meets nature".
Location: Rr. Preshevës, 61000 Viti, Kosovo.
Project: two residential blocks with nine residential floors (floor 10 of Block 1 holds only penthouses), an integrated shopping centre (Qendra Tregtare), a city park with sports and play areas, underground parking.
Features: an individual heat pump in every residence; a waste lift on every floor; park, basketball court, playground and recreation spaces; rooftop terrace; underground parking.
Apartment types (10 total):
Block 1: Type 1 — 3 bedrooms, 120.18 m²; Type 2 — 3 bedrooms, 137.10 m²; Type 3 — 2 bedrooms, 87.77 m²; Type 4 — 2 bedrooms, 86.68 m²; Type 5 — 1 bedroom, 61.51 m²; Type 6 — 3 bedrooms, 123.00 m²; Type 7 — 3 bedrooms, 121.28 m².
Block 2: Type 1 — 2 bedrooms, 103.69 m²; Type 2 — 3 bedrooms, 131.27 m²; Type 3 — 2 bedrooms, 99.08 m².
Penthouses (Block 1, floor 10, each with a pool; separate from the apartment size range): Penthouse Type 7 — 287.10 m²; Penthouse Type 3 — 215.47 m². Penthouse room counts are not published.
Shopping centre: retail and commercial units for lease; businesses can enquire about leasing.
Contacts: Manager +383 44 874 177 (also WhatsApp); Architect +383 44 638 508; Construction engineer (Labi) +383 45 270 856; email vinexshpk@gmail.com.
Not published on the website: prices, availability of specific units, completion date, lease rates, unit sizes for shops.
`;

const Input = z.object({
  question: z.string().trim().min(3).max(800),
  lang: z.enum(["en", "sq"]),
});

// Best-effort abuse guard: each Worker instance keeps its own counters, so this limits
// bursts from one visitor without needing a database round-trip on every question.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_QUESTIONS_PER_WINDOW = 12;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_QUESTIONS_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 2000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}

export const askVinex = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const { getRequest } = await import("@tanstack/react-start/server");
    const headers = getRequest().headers;
    const visitor = headers.get("cf-connecting-ip") ?? headers.get("x-forwarded-for") ?? "unknown";
    if (isRateLimited(visitor)) {
      return { answer: null, error: "rate_limited" as string | null };
    }
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const language = data.lang === "sq" ? "Albanian" : "English";
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions: `You are the Vinex Park assistant helping prospective home buyers and businesses interested in leasing. Answer only from the facts below. Be concise (max ~120 words), warm and helpful. If something is not in the facts (e.g. prices, availability, dates), say so honestly and suggest contacting the manager at +383 44 874 177 (phone/WhatsApp) or vinexshpk@gmail.com. Never invent numbers. Reply in ${language}. Plain text, no markdown headings.\n\nFACTS:\n${KNOWLEDGE}`,
        input: data.question,
      });
      let text = "";
      for (const item of res.output ?? []) {
        if (item.type === "message") {
          for (const c of item.content ?? []) if (c.type === "output_text") text += c.text;
        }
      }
      return { answer: text.trim() || null, error: null as string | null };
    } catch (e) {
      if (e instanceof GatewayError) console.error("Assistant error", e.code, e.httpStatus, e.ids);
      else console.error(e);
      return { answer: null, error: "unavailable" };
    }
  });
