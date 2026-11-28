import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { useT, type Lang } from "@/lib/i18n";
import logo from "@/assets/vinex-logo.webp";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/mall", label: "The Mall" },
  { to: "/residences", label: "Residences" },
  { to: "/park", label: "Park" },
  { to: "/infrastructure", label: "Infrastructure" },
  { to: "/location", label: "Location" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

function LangSwitch() {
  const { lang, setLang, t } = useT();
  // At least 24x24px targets (WCAG 2.5.8); the active language is underlined, not only darker.
  const btn = (l: Lang) =>
    `inline-flex min-h-7 min-w-8 items-center justify-center px-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-foreground ${
      lang === l ? "text-foreground underline decoration-stone-warm underline-offset-4" : "text-foreground/75"
    }`;
  return (
    <div className="flex items-center gap-0.5" role="group" aria-label={t("Language")}>
      <button type="button" lang="en" onClick={() => setLang("en")} className={btn("en")} aria-pressed={lang === "en"}>
        EN<span className="sr-only"> English</span>
      </button>
      <span className="text-foreground/30" aria-hidden>/</span>
      <button type="button" lang="sq" onClick={() => setLang("sq")} className={btn("sq")} aria-pressed={lang === "sq"}>
        SQ<span className="sr-only"> Shqip</span>
      </button>
    </div>
  );
}

export function SiteHeader({ transparentOnTop: _t = false }: { transparentOnTop?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useT();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: close on Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-foreground/10" : "bg-background/85 backdrop-blur-md"
      }`}
    >
      <div className="container-luxe flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={logo} alt="Vinex Park" className="size-7 object-contain" />
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            Vinex<span className="text-stone-warm">.</span>Park
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-8" aria-label={t("Main navigation")}>
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative py-1 text-sm text-foreground/70 transition-colors hover:text-foreground after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-stone-warm after:transition-transform after:duration-300 hover:after:scale-x-100"
              activeProps={{ className: "text-foreground after:scale-x-100" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <LangSwitch />
        </div>

        <div className="lg:hidden flex items-center gap-4">
          <LangSwitch />
          <button onClick={() => setOpen(true)} className="p-2 text-foreground" aria-label={t("Open menu")} aria-expanded={open}>
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Rendered into <body>: the header's backdrop blur would otherwise trap this
          full-screen panel inside the 64px header and leave it see-through. */}
      {open && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-background" role="dialog" aria-modal="true" aria-label={t("Main navigation")}>
          <div className="container-luxe flex h-16 items-center justify-between">
            <span className="flex items-center gap-2.5 font-display text-lg font-semibold">
              <img src={logo} alt="" className="size-7 object-contain" />
              <span>Vinex<span className="text-stone-warm">.</span>Park</span>
            </span>
            <div className="flex items-center gap-6">
              <LangSwitch />
              <button onClick={() => setOpen(false)} aria-label={t("Close menu")}><X className="size-5" /></button>
            </div>
          </div>
          <nav className="container-luxe flex flex-col gap-5 pt-10 pb-28" aria-label={t("Main navigation")}>
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="font-display text-3xl text-foreground/80 hover:text-stone-warm transition-colors"
                activeProps={{ className: "!text-stone-warm" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>
        </div>,
        document.body,
      )}
    </header>
  );
}
