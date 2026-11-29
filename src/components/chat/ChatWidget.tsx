import { useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { useT } from "@/lib/i18n";
import { ChatPanel } from "./ChatPanel";
import { useAssistantChat } from "./useAssistantChat";

/**
 * Site-wide "Ask" button that opens the assistant: a right-hand panel on desktop and a
 * bottom sheet on phones. The contact page has the chat inline, so the button hides there.
 */
export function ChatWidget() {
  const { t } = useT();
  const isMobile = useIsMobile();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  // Kept here, not in the panel, so the conversation survives closing and reopening the panel.
  const chat = useAssistantChat();

  if (pathname === "/contact") return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className={`fixed z-40 right-4 md:right-5 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-24 inline-flex items-center gap-2 rounded-full bg-gold text-charcoal shadow-xl h-12 px-4 hover:bg-cream transition-colors ${open ? "hidden" : ""}`}
        >
          <Sparkles className="size-4" aria-hidden />
          <span className="text-xs uppercase tracking-[0.16em]">{t("Ask Vinex Park")}</span>
        </button>
      </SheetTrigger>
      <SheetContent
        side={isMobile ? "bottom" : "right"}
        className={`flex flex-col gap-0 p-0 bg-background ${isMobile ? "h-[88svh]" : "w-full sm:max-w-md"}`}
      >
        <SheetHeader className="px-5 pt-5 pb-3 border-b border-foreground/10 text-left">
          <SheetTitle className="font-display text-2xl">{t("Ask Vinex Park")}</SheetTitle>
          <SheetDescription>{t("Instant answers from the project information.")}</SheetDescription>
        </SheetHeader>
        <ChatPanel chat={chat} className="flex-1" onNavigate={() => setOpen(false)} autoFocus={!isMobile} />
      </SheetContent>
    </Sheet>
  );
}
