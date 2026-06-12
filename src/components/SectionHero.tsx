import { ReactNode } from "react";
import { PageHero } from "./PageHero";

/**
 * Backwards-compatible wrapper around the minimalist PageHero.
 * The `image` prop is intentionally ignored — the new visual system
 * is type-driven, not photo-driven.
 */
export function SectionHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle}>
      {children}
    </PageHero>
  );
}
