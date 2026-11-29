import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { chatRequestSchema, type ChatStreamEvent } from "@/lib/assistant/chat-schema";
import { buildInstructions, MODEL } from "@/lib/assistant/facts";
import { runAssistant, type AssistantStreamEvent, type InputItem } from "@/lib/assistant/loop";
import { isRateLimited } from "@/lib/assistant/rate-limit";
import { TOOL_DEFINITIONS } from "@/lib/assistant/tools";

// The whole answer, including tool rounds, must finish within this time.
const TIMEOUT_MS = 45_000;

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const Route = createFileRoute("/api/assistant")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ error: "invalid_request" }, 400);
        }
        const parsed = chatRequestSchema.safeParse(body);
        if (!parsed.success) return json({ error: "invalid_request" }, 400);

        const visitor = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for") ?? "unknown";
        if (isRateLimited(visitor)) return json({ error: "rate_limited" }, 429);

        const { lang, messages, page } = parsed.data;
        // The gateway keeps no conversation state, so the recent history is sent every turn.
        const input: InputItem[] = messages.map((m) =>
          m.role === "user"
            ? { role: "user", content: m.content }
            : { role: "assistant", content: [{ type: "output_text", text: m.content }] },
        );
        const signal = AbortSignal.any([request.signal, AbortSignal.timeout(TIMEOUT_MS)]);
        const encoder = new TextEncoder();

        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            const send = (event: ChatStreamEvent) => {
              try {
                controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
              } catch {
                // The visitor closed the connection; nothing left to send to.
              }
            };
            try {
              const { streamResponse } = await import("@lovable.dev/ai-gateway");
              const instructions = buildInstructions(lang, page);
              const result = await runAssistant({
                input,
                stream: async (items) =>
                  (await streamResponse(
                    {
                      model: MODEL,
                      instructions,
                      // The SDK types are narrower than the wire format for these two fields.
                      input: items as never,
                      tools: TOOL_DEFINITIONS as never,
                      tool_choice: "auto",
                    },
                    { signal },
                  )) as unknown as AsyncIterable<AssistantStreamEvent>,
                onText: (delta) => send({ type: "text", delta }),
                onTool: (name) => send({ type: "tool", name }),
                onToolResult: (name, output) => {
                  if (name !== "find_units") return;
                  try {
                    const result = JSON.parse(output) as { count?: number; units?: { slug: string }[] };
                    if (!result.units?.length) return;
                    send({ type: "units", slugs: result.units.slice(0, 4).map((u) => u.slug), total: result.count ?? result.units.length });
                  } catch {
                    // Tool output is our own JSON; ignore if it is ever malformed.
                  }
                },
                toolContext: { lang },
              });
              if (!result.text.trim()) send({ type: "error", code: "unavailable" });
              else send({ type: "done" });
            } catch (e) {
              const { GatewayError, RateLimitError } = await import("@lovable.dev/ai-gateway");
              if (e instanceof GatewayError) console.error("Assistant error", e.code, e.httpStatus, e.ids);
              else console.error("Assistant error", e);
              send({ type: "error", code: e instanceof RateLimitError ? "busy" : "unavailable" });
            } finally {
              try {
                controller.close();
              } catch {
                // Already closed by a disconnect.
              }
            }
          },
        });

        return new Response(stream, {
          headers: {
            "Content-Type": "application/x-ndjson; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});
