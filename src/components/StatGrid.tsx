import type { ReactNode } from "react";
import { SpecRow } from "./SpecRow";

export function StatGrid({
  eyebrow,
  title,
  body,
  rows,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: ReactNode;
  rows: { label: string; value: string; unit?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="container-luxe section-y">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-7">
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="mt-4 text-4xl md:text-5xl text-balance max-w-xl">{title}</h2>
          {body && <div className="mt-8 max-w-xl text-foreground/70 leading-relaxed space-y-4">{body}</div>}
          {children}
        </div>
        <div className="lg:col-span-5">
          <div className="border-t border-foreground/15">
            {rows.map((r) => (
              <SpecRow key={r.label} {...r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
