import { useT } from "@/lib/i18n";

export const WHATSAPP_NUMBER = "38344874177";

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Floating click-to-chat WhatsApp button, shown on every page. */
export function WhatsAppButton() {
  const { t } = useT();
  const label = t("Chat on WhatsApp");
  return (
    <a
      href={whatsappLink(t("Hello, I'm interested in Vinex Park."))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed z-40 right-5 bottom-5 hidden md:flex items-center gap-3"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <span className="hidden md:block pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all bg-foreground text-background text-xs tracking-wide px-3 py-2 shadow-lg">
        {label}
      </span>
      <span className="relative grid place-items-center size-14 rounded-full bg-primary text-primary-foreground shadow-xl transition-transform group-hover:-translate-y-0.5">
        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping [animation-iteration-count:3] motion-reduce:hidden" />
        <svg viewBox="0 0 24 24" className="relative size-7" fill="currentColor" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.71C5.8.71.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.29l5.7-1.5a11.3 11.3 0 0 0 5.74 1.47h.01c6.26 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
        </svg>
      </span>
    </a>
  );
}
