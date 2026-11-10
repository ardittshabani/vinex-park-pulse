import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/** Facts the assistant may use. Keep in sync with the catalog content shown on the site. */
const KNOWLEDGE = `
Vinex Park — "Ku inovacioni takohet me natyrën!" / "Where innovation meets nature".
Location: Rr. Preshevës, 61000 Viti, Kosovo.
Project: two residential blocks, nine floors, an integrated shopping centre (Qendra Tregtare), a city park with sports and play areas, underground parking.
Features: an individual heat pump in every residence; a waste lift on every floor; park, basketball court, playground and recreation spaces; rooftop terrace; underground parking.
Apartment types (10 total):
Block 1: Type 1 — 3 bedrooms, 120.18 m²; Type 2 — 3 bedrooms, 137.10 m²; Type 3 — 2 bedrooms, 87.77 m²; Type 4 — 2 bedrooms, 86.68 m²; Type 5 — 1 bedroom, 61.51 m²; Type 6 — 3 bedrooms, 123.00 m²; Type 7 — 3 bedrooms, 121.28 m².
Block 2: Type 1 — 2 bedrooms, 103.69 m²; Type 2 — 3 bedrooms, 131.27 m²; Type 3 — 2 bedrooms, 99.08 m².
Shopping centre: retail and commercial units for lease; businesses can enquire about leasing.
Contacts: Manager +383 44 874 177 (also WhatsApp); Architect +383 44 638 508; Labi +383 45 270 856; email vinexshpk@gmail.com.
Not published on the website: prices, availability of specific units, completion date, lease rates, unit sizes for shops.
`;

const Input = z.object({
  question: z.string().trim().min(3).max(800),
  lang: z.enum(["en", "sq"]),
});

export const askVinex = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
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
