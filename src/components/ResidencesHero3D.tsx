import { Building3D } from "./Building3D";

export function ResidencesHero3D({
  eyebrow,
  title,
  subtitle,
  stats,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { value: string; label: string }[];
}) {
  return (
    <section className="relative w-full border-b border-foreground/10 bg-background">
      <div className="container-luxe pt-36 pb-16 md:pt-44 md:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <div className="eyebrow reveal">{eyebrow}</div>
          <h1 className="mt-5 text-5xl md:text-6xl xl:text-7xl text-balance reveal reveal-delay-1">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-xl text-foreground/70 text-lg reveal reveal-delay-2">{subtitle}</p>
          )}
          {stats && stats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-foreground/15 pt-6 reveal reveal-delay-3">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-foreground/55">{s.label}</dt>
                  <dd className="mt-1 mono-stat text-xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="lg:col-span-6 reveal reveal-delay-2">
          <Building3D />
        </div>
      </div>
    </section>
  );
}
