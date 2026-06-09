import { Building3D } from "./Building3D";

export function ResidencesHero3D({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative w-full overflow-hidden bg-charcoal text-cream">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(212,175,110,0.18), transparent 55%), linear-gradient(180deg, #0e0e10, #1a1a1c)",
        }}
        aria-hidden="true"
      />
      <div className="relative container-luxe grid lg:grid-cols-2 gap-10 items-center pt-28 pb-20">
        <div>
          <div className="eyebrow text-gold reveal">{eyebrow}</div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl xl:text-7xl text-balance reveal reveal-delay-1">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-xl text-cream/75 text-lg reveal reveal-delay-2">{subtitle}</p>
          )}
          <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-cream/55 reveal reveal-delay-3">
            <span className="gold-rule" />
            <span>Interactive 3D — move your cursor</span>
          </div>
        </div>
        <div className="reveal reveal-delay-2">
          <Building3D />
        </div>
      </div>
    </section>
  );
}
