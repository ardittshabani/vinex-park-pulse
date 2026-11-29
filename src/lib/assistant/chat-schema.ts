import { z } from "zod";

/** Shared by the chat UI and the /api/assistant route (client-safe: no server imports). */
export const MAX_HISTORY = 12;
export const MAX_USER_CHARS = 800;

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(2000),
});

export const chatRequestSchema = z.object({
  lang: z.enum(["en", "sq"]),
  messages: z
    .array(chatMessageSchema)
    .min(1)
    .max(MAX_HISTORY)
    .refine((m) => m[m.length - 1]?.role === "user", "The last message must be from the user.")
    .refine((m) => m.every((x) => x.role !== "user" || x.content.length <= MAX_USER_CHARS), "Message too long."),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;

/** One line of the newline-delimited JSON stream the route sends back. */
export type ChatStreamEvent =
  | { type: "text"; delta: string }
  | { type: "tool"; name: string }
  | { type: "done" }
  | { type: "error"; code: "unavailable" | "busy" };
