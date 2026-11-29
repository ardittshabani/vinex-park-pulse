import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import { ArrowUp, RotateCcw, Square } from "lucide-react";
import { useT } from "@/lib/i18n";
import { MAX_USER_CHARS } from "@/lib/assistant/chat-schema";
import type { AssistantChat, ChatError } from "./useAssistantChat";

const SUGGESTIONS = [
  "What apartment sizes are available?",
  "Which apartments have 3 bedrooms?",
  "Tell me about the penthouses.",
  "Can I lease a shop in the shopping centre?",
];

const ERRORS: Record<ChatError, string> = {
  rate_limited:
    "You've asked a lot of questions in a short time. Please try again in a few minutes or call +383 44 874 177.",
  busy: "The assistant is busy right now. Please try again in a moment or call +383 44 874 177.",
  unavailable: "Sorry, the assistant is unavailable right now. Please call +383 44 874 177.",
};

// Site paths, web links and phone numbers in answers become links.
const LINK_PATTERN = /(https?:\/\/[^\s)]+|\/(?:residences\/[a-z0-9-]+|contact(?:\?unit=[a-z0-9-]+)?)|\+383[\d ]{7,11}\d)/g;

function Linkified({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const router = useRouter();
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    let value = match[0];
    const trailing = value.match(/[.,;:!?]+$/)?.[0] ?? "";
    value = value.slice(0, value.length - trailing.length);
    const start = match.index ?? 0;
    parts.push(text.slice(last, start));
    const linkClass = "underline decoration-stone-warm underline-offset-2 hover:text-stone-warm break-words";
    if (value.startsWith("/")) {
      parts.push(
        <a
          key={start}
          href={value}
          className={linkClass}
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.();
            router.navigate({ href: value });
          }}
        >
          {value}
        </a>,
      );
    } else if (value.startsWith("+")) {
      parts.push(
        <a key={start} href={`tel:${value.replace(/\s+/g, "")}`} className={linkClass}>
          {value}
        </a>,
      );
    } else {
      parts.push(
        <a key={start} href={value} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {value}
        </a>,
      );
    }
    parts.push(trailing);
    last = start + match[0].length;
  }
  parts.push(text.slice(last));
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  );
}

/** The chat itself: message log, suggestions and the input. State comes from useAssistantChat. */
export function ChatPanel({
  chat,
  className = "",
  onNavigate,
  autoFocus,
}: {
  chat: AssistantChat;
  className?: string;
  onNavigate?: () => void;
  autoFocus?: boolean;
}) {
  const { t } = useT();
  const { messages, busy, tool, send, stop, reset } = chat;
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, tool]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const submit = (text: string) => {
    if (!text.trim() || busy) return;
    void send(text);
    setDraft("");
  };

  const status =
    tool === "find_units" ? t("Looking up units…") : tool === "contact_info" ? t("Getting contact details…") : t("Thinking…");

  return (
    <div className={`flex flex-col min-h-0 ${className}`}>
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label={t("Conversation with the Vinex Park assistant")}
        className="flex-1 min-h-0 overflow-y-auto px-4 py-5 space-y-4"
      >
        {messages.length === 0 && (
          <div>
            <p className="text-sm text-foreground/70">
              {t("Get an instant answer based on our project information. For prices and availability, our team will follow up.")}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => submit(t(s))}
                  className="min-h-9 text-left text-xs border border-foreground/20 px-3 py-2 hover:border-foreground/60 transition-colors"
                >
                  {t(s)}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <p className="max-w-[85%] bg-foreground text-background px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line">
                <span className="sr-only">{t("You")}: </span>
                {m.content}
              </p>
            </div>
          ) : (
            <div key={m.id} className="max-w-[92%]">
              {m.content && (
                <p className="border-l-2 border-stone-warm pl-3.5 text-sm leading-relaxed whitespace-pre-line">
                  <span className="sr-only">{t("Assistant")}: </span>
                  <Linkified text={m.content} onNavigate={onNavigate} />
                </p>
              )}
              {!m.content && !m.error && busy && (
                <p className="pl-3.5 text-xs uppercase tracking-[0.16em] text-foreground/60 animate-pulse motion-reduce:animate-none">
                  {status}
                </p>
              )}
              {m.error && <p className="mt-2 text-sm text-destructive">{t(ERRORS[m.error])}</p>}
            </div>
          ),
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(draft);
        }}
        className="border-t border-foreground/10 px-4 py-3"
      >
        <div className="flex items-end gap-2">
          <label className="sr-only" htmlFor="vinex-chat-input">
            {t("Your question")}
          </label>
          <textarea
            id="vinex-chat-input"
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit(draft);
              }
            }}
            rows={1}
            maxLength={MAX_USER_CHARS}
            placeholder={t("Type your question…")}
            className="flex-1 resize-none max-h-32 bg-card/70 border border-foreground/20 px-3 py-2.5 text-sm focus:outline-none focus:border-foreground"
          />
          {busy ? (
            <button
              type="button"
              onClick={stop}
              aria-label={t("Stop")}
              className="grid place-items-center size-11 shrink-0 border border-foreground/30 hover:border-foreground"
            >
              <Square className="size-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="submit"
              aria-label={t("Send")}
              disabled={!draft.trim()}
              className="grid place-items-center size-11 shrink-0 bg-foreground text-background hover:bg-stone-warm transition-colors disabled:opacity-40"
            >
              <ArrowUp className="size-4" />
            </button>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-foreground/60">
          <span>{t("Answers come from the project's published information.")}</span>
          {messages.length > 0 && (
            <button type="button" onClick={reset} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap hover:text-foreground">
              <RotateCcw className="size-3" /> {t("New conversation")}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
