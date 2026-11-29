import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_HISTORY, MAX_USER_CHARS, type ChatStreamEvent } from "@/lib/assistant/chat-schema";
import { useT } from "@/lib/i18n";

export type ChatError = "rate_limited" | "busy" | "unavailable";
export type UiMessage = { id: string; role: "user" | "assistant"; content: string; error?: ChatError };
export type AssistantChat = ReturnType<typeof useAssistantChat>;

/** Chat state plus streaming from /api/assistant. The conversation lives only in memory. */
export function useAssistantChat() {
  const { lang } = useT();
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [tool, setTool] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, MAX_USER_CHARS);
      if (text.length < 2 || busy) return;
      const user: UiMessage = { id: crypto.randomUUID(), role: "user", content: text };
      const assistantId = crypto.randomUUID();
      const history = [...messages.filter((m) => !m.error && m.content.trim()), user]
        .slice(-MAX_HISTORY)
        .map(({ role, content }) => ({ role, content: content.slice(0, 2000) }));
      setMessages((ms) => [...ms, user, { id: assistantId, role: "assistant", content: "" }]);
      setBusy(true);
      setTool(null);
      const controller = new AbortController();
      abortRef.current = controller;
      const patch = (fn: (m: UiMessage) => UiMessage) =>
        setMessages((ms) => ms.map((m) => (m.id === assistantId ? fn(m) : m)));

      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lang, messages: history }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          const error: ChatError = res.status === 429 ? "rate_limited" : "unavailable";
          patch((m) => ({ ...m, error }));
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let newline: number;
          while ((newline = buffer.indexOf("\n")) !== -1) {
            const line = buffer.slice(0, newline).trim();
            buffer = buffer.slice(newline + 1);
            if (!line) continue;
            let event: ChatStreamEvent;
            try {
              event = JSON.parse(line) as ChatStreamEvent;
            } catch {
              continue;
            }
            if (event.type === "text") {
              const delta = event.delta;
              setTool(null);
              patch((m) => ({ ...m, content: m.content + delta }));
            } else if (event.type === "tool") {
              setTool(event.name);
            } else if (event.type === "error") {
              const error = event.code;
              patch((m) => ({ ...m, error }));
            }
          }
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") patch((m) => ({ ...m, error: "unavailable" }));
      } finally {
        setBusy(false);
        setTool(null);
        abortRef.current = null;
      }
    },
    [busy, lang, messages],
  );

  const stop = useCallback(() => abortRef.current?.abort(), []);
  const reset = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
  }, []);

  return { messages, busy, tool, send, stop, reset };
}
