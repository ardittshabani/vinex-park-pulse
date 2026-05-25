import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { useT } from "@/lib/i18n";
import logo from "@/assets/vinex-logo.png";

export function SiteFooter() {
  const { t } = useT();
  return (
    <footer className="bg-charcoal text-cream/80 mt-32">
      <div className="container-luxe py-20 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Vinex Park" className="size-12 object-contain" />
            <div className="font-display text-3xl text-cream">
              Vinex<span className="text-gold">.</span>Park
            </div>
          </div>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
            {t("A new urban village — where refined residences, an open-air mall, and community life come together under one architectural vision.")}
          </p>
          <div className="mt-8 flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" aria-label="social"
                className="size-10 grid place-items-center border border-cream/15 hover:border-gold hover:text-gold transition-colors">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow text-gold">{t("Explore")}</div>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/about" className="hover:text-gold">{t("About")}</Link></li>
            <li><Link to="/mall" className="hover:text-gold">{t("The Mall")}</Link></li>
            <li><Link to="/residences" className="hover:text-gold">{t("Residences")}</Link></li>
            <li><Link to="/location" className="hover:text-gold">{t("Location")}</Link></li>
            <li><Link to="/news" className="hover:text-gold">{t("News")}</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow text-gold">{t("Contact")}</div>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="size-4 mt-0.5 text-gold" /> {t("Vinex Park, M2 Highway, Shtime, Kosovo")}</li>
            <li className="flex gap-3"><Phone className="size-4 mt-0.5 text-gold" /> +383 44 000 000</li>
            <li className="flex gap-3"><Mail className="size-4 mt-0.5 text-gold" /> hello@vinexpark.com</li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow text-gold">{t("Leasing & Sales")}</div>
          <p className="mt-5 text-sm text-cream/60">{t("Speak with our team about retail leasing, residential reservations and investment opportunities.")}</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 border border-gold text-gold px-5 py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-gold hover:text-charcoal transition-all">
            {t("Get in touch →")}
          </Link>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-luxe py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/40">
          <div>© {new Date().getFullYear()} Vinex Park. {t("All rights reserved.")}</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">{t("Privacy")}</a>
            <a href="#" className="hover:text-gold">{t("Terms")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
