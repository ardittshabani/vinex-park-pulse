import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string; // tailwind aspect ratio class, e.g. "aspect-[16/9]"
  eyebrow?: string;
  priority?: boolean;
  /** Tailwind object-position class, e.g. "object-top" */
  position?: string;
};

export function Figure({ src, alt, caption, aspect = "aspect-[16/9]", eyebrow, priority, position = "object-center" }: Props) {
  // Track the failing src so a new image gets a fresh attempt.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === src;
  const imgRef = useRef<HTMLImageElement>(null);

  // SSR markup can fail before hydration attaches onError, so check once mounted.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailedSrc(src);
  }, [src]);

  return (
    <figure className="w-full">
      <div className={`relative w-full overflow-hidden border border-foreground/10 bg-secondary/40 ${aspect}`}>
        {failed ? (
          <div
            role="img"
            aria-label={alt}
            className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--gold-soft)_70%,transparent),transparent_60%),linear-gradient(135deg,var(--secondary),var(--muted))]"
          >
            <span className="eyebrow !mt-0 text-foreground/50">{eyebrow ?? "Vinex Park"}</span>
          </div>
        ) : (
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFailedSrc(src)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${position}`}
          />
        )}
      </div>
      {(eyebrow || caption) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-foreground/55">
          {eyebrow && <span className="eyebrow !mt-0">{eyebrow}</span>}
          {caption && <span className="text-[12px] leading-relaxed text-foreground/60">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
