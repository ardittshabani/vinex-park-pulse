import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useT } from "@/lib/i18n";
import { penthouses } from "@/lib/penthouses";
import { whatsappLink } from "@/components/WhatsAppButton";

export function Penthouses() {
  const { t } = useT();
  return (
    <section className="border-y border-foreground/10 bg-secondary/50">
      <div className="container-luxe section-y">
        <div className="max-w-2xl">
          <div className="eyebrow">{t("Penthouses")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("Penthouses with a pool, on the 10th floor.")}</h2>
          <p className="mt-5 text-foreground/70">{t("Floor 10 holds only the penthouses: two types, each with a pool. Their sizes are separate from the apartment range.")}</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-10 lg:gap-14">
          {penthouses.map((p) => {
            const label = `${t("Penthouse")} · ${p.name}`;
            return (
              <article key={p.slug} id={p.slug} className="flex flex-col scroll-mt-24">
                <a
                  href={p.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-md border border-foreground/10"
                  aria-label={`${t("Open full floor plan")}: ${label}`}
                >
                  <img
                    src={p.image}
                    alt={`${t("Floor plan of the penthouse")} ${p.name}, ${p.area} m²`}
                    width={1000}
                    height={1250}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto transition-transform duration-700 hover:scale-[1.02]"
                  />
                </a>
                <h3 className="mt-6 font-display text-3xl">{label}</h3>
                <dl className="mt-4 border-t border-foreground/15">
                  {[
                    { label: t("Block"), value: t(p.block) },
                    { label: t("Area"), value: `${p.area} m²` },
                    { label: t("Floor"), value: String(p.floor) },
                    { label: t("Pool"), value: t("Yes") },
                    { label: t("Price"), value: t("On request") },
                  ].map((r) => (
                    <div key={r.label} className="spec-row">
                      <dt className="text-foreground/80">{r.label}</dt>
                      <dd className="mono-stat text-foreground/70 text-sm">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    search={{ unit: p.slug }}
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors"
                  >
                    {t("Request price")} <ArrowRight className="size-3.5" />
                  </Link>
                  <a
                    href={whatsappLink(`${t("Hello, I would like the price for")} ${t(p.block)} · ${label} (${p.area} m²).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border border-foreground/30 px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-foreground"
                  >
                    <MessageCircle className="size-3.5" /> {t("Ask on WhatsApp")}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
