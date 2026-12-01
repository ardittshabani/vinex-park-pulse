import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { MAX_HISTORY, MAX_USER_CHARS } from "@/lib/assistant/chat-limits";
import type { ChatStreamEvent } from "@/lib/assistant/chat-schema";
import { useT } from "@/lib/i18n";

export type ChatError = "rate_limited" | "busy" | "unavailable";
export type UiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  error?: ChatError;
  /** Units the assistant looked up, shown as cards under its reply. */
  units?: { slugs: string[]; total: number };
};
export type AssistantChat = ReturnType<typeof useAssistantChatState>;

// Per-tab convenience only: the conversation survives reloads in this tab and nothing else.
const STORAGE_KEY = "vinex-chat-v1";

function loadStored(): UiMessage[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as UiMessage[]) : [];
    return Array.isArray(parsed) ? parsed.filter((m) => m && (m.content || m.error)).slice(-40) : [];
  } catch {
    return [];
  }
}

function currentPage(): string | undefined {
  const path = window.location.pathname;
  return path.length <= 120 && /^\/[a-z0-9/-]*$/.test(path) ? path : undefined;
}

/** Chat state plus streaming from /api/assistant. */
function useAssistantChatState() {
  const { lang } = useT();
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [tool, setTool] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const restored = useRef(false);

  // Restore after mount so server and first client render match.
  useEffect(() => {
    setMessages(loadStored());
    restored.current = true;
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    if (!restored.current || busy) return;
    try {
      if (messages.length) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
      else window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage can be blocked (private mode); the chat still works without it.
    }
  }, [messages, busy]);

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
          body: JSON.stringify({ lang, messages: history, page: currentPage() }),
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
            } else if (event.type === "units") {
              const units = { slugs: event.slugs, total: event.total };
              patch((m) => ({ ...m, units }));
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

const ChatContext = createContext<AssistantChat | null>(null);

/** One conversation for the whole site: the floating chat and the contact page share it. */
export function ChatProvider({ children }: { children: ReactNode }) {
  const chat = useAssistantChatState();
  return createElement(ChatContext.Provider, { value: chat }, children);
}

export function useChat(): AssistantChat {
  const chat = useContext(ChatContext);
  if (!chat) throw new Error("useChat must be used inside ChatProvider");
  return chat;
}
