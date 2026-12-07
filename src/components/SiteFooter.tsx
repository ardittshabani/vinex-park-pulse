import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, type LucideIcon } from "lucide-react";
import { useT } from "@/lib/i18n";
import logo from "@/assets/vinex-logo.webp";

const SOCIALS: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: "Instagram", href: "https://www.instagram.com/vinexpark", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/share/1ECDwwWyJd/", Icon: Facebook },
];

export function SiteFooter() {
  const { t } = useT();
  return (
    <footer className="bg-background border-t border-foreground/15 mt-24">
      <div className="container-luxe py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="Vinex Park" className="size-8 object-contain" />
            <div className="font-display text-xl font-semibold">
              Vinex<span className="text-stone-warm">.</span>Park
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground/65">
            {t("A new urban village — where refined residences, an open-air mall, and community life come together under one architectural vision.")}
          </p>
          {SOCIALS.length > 0 && (
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="size-11 grid place-items-center border border-foreground/15 hover:border-foreground/40 transition-colors"
                >
                  <Icon className="size-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow">{t("Explore")}</div>
          <ul className="mt-3 md:mt-5 md:space-y-2.5 text-sm">
            <li><Link to="/about" className="inline-flex min-h-11 md:min-h-0 items-center text-foreground/75 hover:text-foreground">{t("About")}</Link></li>
            <li><Link to="/mall" className="inline-flex min-h-11 md:min-h-0 items-center text-foreground/75 hover:text-foreground">{t("The Mall")}</Link></li>
            <li><Link to="/residences" className="inline-flex min-h-11 md:min-h-0 items-center text-foreground/75 hover:text-foreground">{t("Residences")}</Link></li>
            <li><Link to="/park" className="inline-flex min-h-11 md:min-h-0 items-center text-foreground/75 hover:text-foreground">{t("Park")}</Link></li>
            <li><Link to="/infrastructure" className="inline-flex min-h-11 md:min-h-0 items-center text-foreground/75 hover:text-foreground">{t("Infrastructure")}</Link></li>
            <li><Link to="/location" className="inline-flex min-h-11 md:min-h-0 items-center text-foreground/75 hover:text-foreground">{t("Location")}</Link></li>
            <li><Link to="/gallery" className="inline-flex min-h-11 md:min-h-0 items-center text-foreground/75 hover:text-foreground">{t("Gallery")}</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow">{t("Project")}</div>
          <dl className="mt-5 text-sm divide-y divide-foreground/10">
            <div className="flex justify-between py-2"><dt className="text-foreground/75">{t("Blocks")}</dt><dd className="mono-stat">7</dd></div>
            <div className="flex justify-between py-2"><dt className="text-foreground/75">{t("Floors")}</dt><dd className="mono-stat">9</dd></div>
            <div className="flex justify-between py-2"><dt className="text-foreground/75">{t("Unit types")}</dt><dd className="mono-stat">17</dd></div>
          </dl>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow">{t("Contact")}</div>
          <ul className="mt-3 md:mt-5 md:space-y-2 text-sm text-foreground/75">
            <li className="py-2 md:py-0">Rr. Preshevës, 61000 Viti, Kosovë</li>
            <li><a href="tel:+38344874177" className="inline-flex min-h-11 md:min-h-0 items-center hover:text-foreground">+383 44 874 177</a></li>
            <li><a href="mailto:vinexshpk@gmail.com" className="inline-flex min-h-11 md:min-h-0 items-center hover:text-foreground">vinexshpk@gmail.com</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-foreground/10">
        {/* On phones, extra room below so the floating "Ask Vinex Park" button never covers this row */}
        <div className="container-luxe pt-5 pb-[4.5rem] md:pb-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-foreground/75">
          <div>© {new Date().getFullYear()} Vinex Park. {t("All rights reserved.")}</div>
          <Link to="/privacy" className="inline-flex min-h-11 md:min-h-0 items-center hover:text-foreground">{t("Privacy")}</Link>
        </div>
      </div>
    </footer>
  );
}
