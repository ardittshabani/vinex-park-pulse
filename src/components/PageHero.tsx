import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  stats,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { value: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative w-full border-b border-foreground/10">
      <div className="container-luxe pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="eyebrow reveal">{eyebrow}</div>
            <h1 className="mt-5 text-5xl md:text-6xl xl:text-7xl text-balance reveal reveal-delay-1">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-6 max-w-2xl text-lg text-foreground/70 reveal reveal-delay-2">{subtitle}</p>
            )}
            {children}
          </div>
          {stats && stats.length > 0 && (
            <div className="lg:col-span-4 reveal reveal-delay-3">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-foreground/15 pt-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="text-[10px] uppercase tracking-[0.22em] text-foreground/55">{s.label}</dt>
                    <dd className="mt-1 mono-stat text-2xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
