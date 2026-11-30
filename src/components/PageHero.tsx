import type { ReactNode } from "react";
import { isPhoto, type Photo } from "@/lib/photo";

/**
 * Page header. Static on purpose: the title, text and photo show on the first frame,
 * with no entrance or scroll animation, so the page paints and settles quickly.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  stats,
  image,
  imageSrcSet,
  mobileImage,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { value: string; label: string }[];
  /** Optional full-bleed background photo: a URL or a prepared photo (AVIF with WebP fallback). */
  image?: string | Photo;
  /** Optional responsive sources for `image`, e.g. "small.webp 960w, large.webp 1920w". */
  imageSrcSet?: string;
  /** Optional portrait srcset for phones held upright (art direction), so a wide photo is not cropped and enlarged. */
  mobileImage?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={`relative w-full overflow-hidden ${image ? "dark-band min-h-[92svh] flex items-end" : "border-b border-foreground/10"}`}
    >
      {image && (
        <>
          <div className="absolute inset-0">
            <picture>
              {mobileImage && (
                <source media="(max-width: 767px) and (orientation: portrait)" srcSet={mobileImage} sizes="100vw" />
              )}
              {isPhoto(image) && <source type="image/avif" srcSet={image.avif} sizes="100vw" />}
              {isPhoto(image) && <source type="image/webp" srcSet={image.webp} sizes="100vw" />}
              <img
                src={isPhoto(image) ? image.src : image}
                srcSet={isPhoto(image) ? undefined : imageSrcSet}
                sizes="100vw"
                alt=""
                className="absolute inset-0 size-full object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/5" />
          {/* The portrait phone image is a light facade, so cream text needs a darker base there. */}
          {mobileImage && <div className="absolute inset-0 bg-espresso/50 md:hidden" aria-hidden />}
        </>
      )}
      <div className={`relative container-luxe w-full ${image ? "pt-32 pb-12 md:pb-32" : "pt-32 pb-16 md:pt-44 md:pb-28"}`}>
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className={`eyebrow ${image ? "!text-gold-soft [text-shadow:0_1px_10px_rgb(0_0_0/0.65)]" : ""}`}>{eyebrow}</div>
            <h1 className="mt-5 text-5xl md:text-7xl xl:text-8xl text-balance">
              {title}
            </h1>
            {subtitle && (
              <p className={`mt-6 max-w-2xl text-base md:text-lg ${image ? "text-cream/80" : "text-foreground/70"}`}>{subtitle}</p>
            )}
            {children}
          </div>
          {stats && stats.length > 0 && (
            <div className={`lg:col-span-4 ${image ? "hidden md:block" : ""}`}>
              <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 p-6 rounded-md border ${image ? "border-cream/15 bg-cream/5 backdrop-blur-md" : "border-foreground/10 bg-card/60"}`}>
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col justify-between">
                    <dt className={`text-[10px] uppercase tracking-[0.22em] ${image ? "text-cream/60" : "text-foreground/75"}`}>{s.label}</dt>
                    <dd className="mt-1 mono-stat text-3xl font-light">
                      {s.value}
                    </dd>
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
