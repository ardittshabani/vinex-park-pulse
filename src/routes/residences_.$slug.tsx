import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { getUnit, sharedFeatures, units } from "@/lib/units";
import { useT } from "@/lib/i18n";
import { FloorPlans } from "@/components/FloorPlans";
import { whatsappLink } from "@/components/WhatsAppButton";

export const Route = createFileRoute("/residences_/$slug")({
  loader: ({ params }) => {
    const unit = getUnit(params.slug);
    if (!unit) throw notFound();
    return { unit };
  },
  head: ({ loaderData, params }) => {
    const u = loaderData?.unit;
    const title = u ? `${u.block} · ${u.name} — ${u.bedrooms}-bedroom, ${u.area} m² | Vinex Park` : "Residence — Vinex Park";
    const desc = u ? `${u.bedrooms}-bedroom apartment of ${u.area} m² in ${u.block} at Vinex Park, Viti. Price on request.` : "Apartment type at Vinex Park, Viti.";
    const url = `https://vinex-park.lovable.app/residences/${params.slug}`;
    return {
      meta: [
        { title }, { name: "description", content: desc },
        { property: "og:title", content: title }, { property: "og:description", content: desc },
        { property: "og:type", content: "product" }, { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: () => (
    <div className="container-luxe section-y pt-40">
      <h1 className="text-4xl">Apartment not found</h1>
      <Link to="/residences" className="mt-6 inline-block underline">Back to residences</Link>
    </div>
  ),
  component: UnitPage,
});

function UnitPage() {
  const { unit: u } = Route.useLoaderData();
  const { t } = useT();
  const same = units.filter((x) => x.block === u.block);
  const idx = same.findIndex((x) => x.slug === u.slug);
  const next = same[(idx + 1) % same.length];
  const rooms = `${u.bedrooms}-bedroom`;

  return (
    <>
      <section className="container-luxe pt-32 md:pt-40 pb-12">
        <Link to="/residences" className="flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-foreground/60 hover:text-foreground">
          <ArrowLeft className="size-3" /> {t("All residences")}
        </Link>
        <div className="mt-8 eyebrow">{t(u.block)}</div>
        <h1 className="mt-4 text-5xl md:text-7xl">{u.name}</h1>
        <p className="mt-4 text-lg text-foreground/70">{t(rooms)} · <span className="mono-stat">{u.area} m²</span></p>
      </section>

      <FloorPlans slug={u.slug} name={`${t(u.block)} · ${u.name}`} />

      <section className="border-y border-foreground/10 bg-secondary/50">
        <div className="container-luxe section-y grid lg:grid-cols-12 gap-10">
          <dl className="lg:col-span-6 border-t border-foreground/15">
            {[
              { label: t("Block"), value: t(u.block) },
              { label: t("Type"), value: u.name },
              { label: t("Rooms"), value: t(rooms) },
              { label: t("Area"), value: `${u.area} m²` },
              { label: t("Floors"), value: u.floors ?? t("On request") },
              ...(u.status
                ? [{ label: t("Status"), value: t(u.status === "available" ? "Available" : u.status === "reserved" ? "Reserved" : "Sold") }]
                : []),
              { label: t("Price"), value: t("On request") },
            ].map((r) => (
              <div key={r.label} className="spec-row">
                <dt className="text-foreground/80">{r.label}</dt>
                <dd className="mono-stat text-foreground/70 text-sm">{r.value}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-6">
            <div className="eyebrow">{t("Features")}</div>
            <ul className="mt-6 space-y-4">
              {sharedFeatures.map((f) => (
                <li key={f} className="flex gap-3 text-foreground/80"><Check className="size-4 mt-1 text-stone-warm shrink-0" />{t(f)}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-foreground/60">{t("Prices are shared per apartment, on request. Request this unit and our team will send you the current price by phone, WhatsApp or email.")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" search={{ unit: u.slug }} className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
                {t("Request price")} <ArrowRight className="size-3.5" />
              </Link>
              <a
                href={whatsappLink(`${t("Hello, I would like the price for")} ${t(u.block)} · ${u.name} (${u.area} m²).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border border-foreground/30 px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-foreground"
              >
                <MessageCircle className="size-3.5" /> {t("Ask on WhatsApp")}
              </a>
              {next.slug !== u.slug && (
                <Link to="/residences/$slug" params={{ slug: next.slug }} className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border border-foreground/30 px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-foreground">
                  {t("Next type")}: {next.name} <ArrowRight className="size-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
