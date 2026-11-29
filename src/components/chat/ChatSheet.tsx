import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { useT } from "@/lib/i18n";
import { ChatPanel } from "./ChatPanel";
import { useChat } from "./useAssistantChat";

/** The chat panel itself. Loaded on demand the first time a visitor opens the chat. */
export default function ChatSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useT();
  const isMobile = useIsMobile();
  const chat = useChat();
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={isMobile ? "bottom" : "right"}
        className={`flex flex-col gap-0 p-0 bg-background ${isMobile ? "h-[88svh]" : "w-full sm:max-w-md"}`}
      >
        <SheetHeader className="px-5 pt-5 pb-3 border-b border-foreground/10 text-left">
          <SheetTitle className="font-display text-2xl">{t("Ask Vinex Park")}</SheetTitle>
          <SheetDescription>{t("Instant answers from the project information.")}</SheetDescription>
        </SheetHeader>
        <ChatPanel chat={chat} className="flex-1" onNavigate={() => onOpenChange(false)} autoFocus={!isMobile} />
      </SheetContent>
    </Sheet>
  );
}
