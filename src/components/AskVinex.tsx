import { useT } from "@/lib/i18n";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { useAssistantChat } from "@/components/chat/useAssistantChat";

/** Contact-page section with the streaming assistant inline. */
export function AskVinex() {
  const { t } = useT();
  const chat = useAssistantChat();
  return (
    <section className="container-luxe section-y border-t border-foreground/10">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t("Ask Vinex Park")}</div>
          <h2 className="mt-4 text-3xl md:text-4xl text-balance">{t("Questions about homes or leasing?")}</h2>
          <p className="mt-4 text-foreground/70">{t("Get an instant answer based on our project information. For prices and availability, our team will follow up.")}</p>
        </div>
        <div className="lg:col-span-7">
          <ChatPanel chat={chat} className="h-[30rem] border border-foreground/15 bg-card/40" />
        </div>
      </div>
    </section>
  );
}
