import { ReactNode } from "react";

export function SectionHero({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
      <div className="relative h-full container-luxe flex flex-col justify-end pb-20 text-cream">
        <div className="eyebrow text-gold reveal">{eyebrow}</div>
        <h1 className="mt-4 font-display text-5xl md:text-7xl max-w-4xl text-balance reveal reveal-delay-1">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-xl text-cream/80 text-lg reveal reveal-delay-2">{subtitle}</p>
        )}
        {children && <div className="mt-8 reveal reveal-delay-3">{children}</div>}
      </div>
    </section>
  );
}
