import { Link, useLocation } from "@tanstack/react-router";
import { MessageCircle, Phone, Send } from "lucide-react";
import { useT } from "@/lib/i18n";
import { whatsappLink } from "@/components/WhatsAppButton";
import { getUnit } from "@/lib/units";
import { getPenthouse } from "@/lib/penthouses";

/** Phone-only bar pinned to the bottom of the screen: Call · WhatsApp · Inquire. */
export function MobileActionBar() {
  const { t } = useT();
  const { pathname } = useLocation();
  const onContact = pathname === "/contact";
  // On a unit page the bar asks about that unit: WhatsApp text and "Request price" name it.
  const slug = pathname.startsWith("/residences/") ? (pathname.split("/")[2] ?? "") : "";
  const catalogueUnit = slug ? getUnit(slug) : undefined;
  const penthouse = slug ? getPenthouse(slug) : undefined;
  const unit = catalogueUnit ?? penthouse;
  const unitLabel = catalogueUnit
    ? `${t(catalogueUnit.block)} · ${catalogueUnit.name}`
    : penthouse
      ? `${t(penthouse.block)} · ${t("Penthouse")} · ${penthouse.name}`
      : "";
  const waText = unit
    ? `${t("Hello, I would like the price for")} ${unitLabel} (${unit.area} m²).`
    : t("Hello, I'm interested in Vinex Park.");
  const item =
    "flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] uppercase tracking-[0.16em] text-cream active:bg-cream/10";
  return (
    <nav
      aria-label={t("Quick contact")}
      className="md:hidden fixed inset-x-0 bottom-0 z-40 flex bg-espresso/95 backdrop-blur border-t border-cream/15"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href="tel:+38344874177" className={item}>
        <Phone className="size-4" /> {t("Call")}
      </a>
      <a
        href={whatsappLink(waText)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} border-x border-cream/15`}
      >
        <MessageCircle className="size-4" /> WhatsApp
      </a>
      {unit ? (
        <Link to="/contact" search={{ unit: unit.slug }} className={`${item} text-gold`}>
          <Send className="size-4" /> {t("Request price")}
        </Link>
      ) : onContact ? (
        <a href="#top" className={item} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }}>
          <Send className="size-4" /> {t("Inquire")}
        </a>
      ) : (
        <Link to="/contact" className={`${item} text-gold`}>
          <Send className="size-4" /> {t("Inquire")}
        </Link>
      )}
    </nav>
  );
}
