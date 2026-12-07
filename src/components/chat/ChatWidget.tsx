import { lazy, Suspense, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useT } from "@/lib/i18n";

// The panel (dialog, chat UI, contact form) downloads only when the chat is first opened,
// so it does not weigh on every page's first load.
const ChatSheet = lazy(() => import("./ChatSheet"));

/**
 * Site-wide "Ask" button. Opens the assistant: a right-hand panel on desktop and a bottom sheet
 * on phones. The contact page has the chat inline, so the button hides there. The conversation
 * itself lives in ChatProvider and is shared with the contact page.
 */
export function ChatWidget() {
  const { t } = useT();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  if (pathname === "/contact") return null;

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    // Return focus to the button the chat was opened from.
    if (!next) requestAnimationFrame(() => buttonRef.current?.focus());
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        // Start downloading the panel as soon as the visitor shows intent.
        onPointerEnter={() => setLoaded(true)}
        onFocus={() => setLoaded(true)}
        className={`fixed z-40 right-4 md:right-5 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-24 inline-flex items-center justify-center gap-2 rounded-full bg-gold text-charcoal shadow-xl size-12 md:w-auto md:px-4 hover:bg-cream transition-colors ${open ? "hidden" : ""}`}
      >
        <Sparkles className="size-5 md:size-4" aria-hidden />
        {/* On phones the button is a round icon so it covers less of the page; the name stays for screen readers. */}
        <span className="sr-only md:not-sr-only text-xs uppercase tracking-[0.16em]">{t("Ask Vinex Park")}</span>
      </button>
      {loaded && (
        <Suspense fallback={null}>
          <ChatSheet open={open} onOpenChange={onOpenChange} />
        </Suspense>
      )}
    </>
  );
}
