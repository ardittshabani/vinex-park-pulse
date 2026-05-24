import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/mall", label: "The Mall" },
  { to: "/residences", label: "Residences" },
  { to: "/location", label: "Location" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader({ transparentOnTop = false }: { transparentOnTop?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !transparentOnTop || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container-luxe flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className={`font-display text-2xl tracking-tight ${solid ? "text-foreground" : "text-cream"}`}>
            Vinex<span className="text-gold">.</span>Park
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-sm tracking-wide transition-colors hover:text-gold ${
                solid ? "text-foreground/80" : "text-cream/90"
              }`}
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 border border-gold text-gold px-5 py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-gold hover:text-charcoal transition-all duration-300"
          >
            Lease a Space →
          </Link>
        </div>

        <button
          onClick={() => setOpen(true)}
          className={`lg:hidden p-2 ${solid ? "text-foreground" : "text-cream"}`}
          aria-label="Open menu"
        >
          <Menu className="size-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-charcoal text-cream animate-fade-in">
          <div className="container-luxe flex h-20 items-center justify-between">
            <span className="font-display text-2xl">Vinex<span className="text-gold">.</span>Park</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu"><X className="size-6" /></button>
          </div>
          <nav className="container-luxe flex flex-col gap-6 pt-12">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="font-display text-4xl hover:text-gold transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex w-fit border border-gold text-gold px-6 py-3 text-xs uppercase tracking-[0.18em]"
            >
              Lease a Space →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
