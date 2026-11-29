import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useRouter } from "@tanstack/react-router";
import { ArrowUp, MessageCircle, RotateCcw, Square } from "lucide-react";
import { getUnit } from "@/lib/units";
import { getPenthouse } from "@/lib/penthouses";
import { getPlan } from "@/lib/floorplans";
import { whatsappLink } from "@/components/WhatsAppButton";
import { useT } from "@/lib/i18n";
import { MAX_USER_CHARS } from "@/lib/assistant/chat-schema";
import type { AssistantChat, ChatError } from "./useAssistantChat";
import { ChatLeadForm } from "./ChatLeadForm";

const DEFAULT_SUGGESTIONS = [
  "What apartment sizes are available?",
  "Which apartments have 3 bedrooms?",
  "Tell me about the penthouses.",
  "Can I lease a shop in the shopping centre?",
];

/** Starter questions that fit the page the visitor is on. */
function suggestionsFor(path: string): string[] {
  if (/^\/residences\/penthouse-/.test(path))
    return ["Tell me about this penthouse.", "How can I get the price for this penthouse?", "Which apartments have 3 bedrooms?"];
  if (/^\/residences\/.+/.test(path))
    return ["How big is this apartment?", "How can I get the price for this apartment?", "What does this apartment include?"];
  if (path === "/residences")
    return ["What is the smallest apartment?", "Which apartments have 3 bedrooms?", "Tell me about the penthouses."];
  if (path === "/mall")
    return ["Can I lease a shop in the shopping centre?", "Where is the shopping centre?", "What features do the homes include?"];
  if (path === "/location") return ["What is near Vinex Park?", "Where is Vinex Park?", "What apartment sizes are available?"];
  return DEFAULT_SUGGESTIONS;
}

/** Cards for the units the assistant looked up, built from the site's data rather than the model's text. */
function UnitCards({ slugs, total, onNavigate }: { slugs: string[]; total: number; onNavigate?: () => void }) {
  const { t } = useT();
  const cards = slugs
    .map((slug) => {
      const u = getUnit(slug);
      if (u)
        return { slug, title: `${t(u.block)} · ${u.name}`, sub: `${t(`${u.bedrooms}-bedroom`)} · ${u.area} m²`, img: getPlan(slug, "furnished") };
      const p = getPenthouse(slug);
      if (p)
        return {
          slug,
          title: `${t(p.block)} · ${t("Penthouse")} ${p.name}`,
          sub: `${t("With pool")} · ${t("Floor")} ${p.floor} · ${p.area} m²`,
          img: p.image,
        };
      return null;
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);
  if (!cards.length) return null;
  const linkClass = "text-stone-warm hover:text-foreground";
  return (
    <div className="mt-3 pl-3.5 space-y-2">
      {cards.map((c) => (
        <div key={c.slug} className="flex gap-3 border border-foreground/10 bg-card/70 p-2">
          {c.img && <img src={c.img} alt="" loading="lazy" className="size-16 shrink-0 bg-white object-contain" />}
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">{c.title}</div>
            <div className="text-xs text-foreground/65">{c.sub}</div>
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.14em]">
              <Link to="/residences/$slug" params={{ slug: c.slug }} onClick={onNavigate} className={linkClass}>
                {t("View details")}
              </Link>
              <Link to="/contact" search={{ unit: c.slug }} onClick={onNavigate} className={linkClass}>
                {t("Request price")}
              </Link>
            </div>
          </div>
        </div>
      ))}
      {total > cards.length && (
        <Link to="/residences" onClick={onNavigate} className="inline-block text-xs underline decoration-stone-warm underline-offset-2 hover:text-stone-warm">
          {t("See all in the unit explorer")} ({total})
        </Link>
      )}
    </div>
  );
}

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
  const { pathname } = useLocation();
  const suggestions = suggestionsFor(pathname);
  const lastQuestion = [...messages].reverse().find((m) => m.role === "user")?.content;
  // Offer the call-back form once the assistant has given at least one real answer.
  const hasAnswer = messages.some((m) => m.role === "assistant" && m.content.trim() && !m.error);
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
              {suggestions.map((s) => (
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
              {m.units && <UnitCards slugs={m.units.slugs} total={m.units.total} onNavigate={onNavigate} />}
              {!m.content && !m.error && busy && (
                <p className="pl-3.5 text-xs uppercase tracking-[0.16em] text-foreground/60 animate-pulse motion-reduce:animate-none">
                  {status}
                </p>
              )}
              {m.error && <p className="mt-2 text-sm text-destructive">{t(ERRORS[m.error])}</p>}
            </div>
          ),
        )}
        {hasAnswer && !busy && <ChatLeadForm messages={messages} onNavigate={onNavigate} />}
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
        <p className="mt-2 text-[11px] text-foreground/60">{t("Answers come from the project's published information.")}</p>
        {messages.length > 0 && (
          <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-foreground/70">
            {lastQuestion ? (
              <a
                href={whatsappLink(`${t("Hello, I have a question about Vinex Park:")} ${lastQuestion}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap hover:text-foreground"
              >
                <MessageCircle className="size-3" /> {t("Continue on WhatsApp")}
              </a>
            ) : (
              <span />
            )}
            <button type="button" onClick={reset} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap hover:text-foreground">
              <RotateCcw className="size-3" /> {t("New conversation")}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
