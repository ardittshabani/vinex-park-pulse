import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  /** Classes for the placeholder wrapper and layout of the image box. */
  className?: string;
  /** Classes for the <img> itself. */
  imgClassName?: string;
  loading?: "lazy" | "eager";
  /** Short label shown on the placeholder when the image cannot load. */
  label?: string;
};

/**
 * An <img> that swaps in a neutral placeholder if the file fails to load.
 * Server-rendered images can fail before hydration attaches onError, so the
 * element is also checked once mounted.
 */
export function SafeImage({ src, alt, className = "", imgClassName = "", loading = "lazy", label }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const failed = failedSrc === src;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailedSrc(src);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--gold-soft)_70%,transparent),transparent_60%),linear-gradient(135deg,var(--secondary),var(--muted))] ${className}`}
      >
        <span className="eyebrow !mt-0 text-foreground/50">{label ?? "Vinex Park"}</span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={imgClassName}
    />
  );
}
