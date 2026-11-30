import { useEffect, useRef, useState } from "react";
import { isPhoto, type Photo } from "@/lib/photo";

type Props = {
  /** A URL, or a prepared photo (AVIF with WebP fallback at several widths). */
  src: string | Photo;
  alt: string;
  /** Classes for the placeholder wrapper and layout of the image box. */
  className?: string;
  /** Classes for the <img> itself. */
  imgClassName?: string;
  loading?: "lazy" | "eager";
  /** Short label shown on the placeholder when the image cannot load. */
  label?: string;
  /** Rendered width of the image, for choosing a file from a prepared photo. */
  sizes?: string;
  /** "high" for the image that is likely the largest on first screen. */
  fetchPriority?: "high" | "low" | "auto";
};

/**
 * An <img> that swaps in a neutral placeholder if the file fails to load.
 * Server-rendered images can fail before hydration attaches onError, so the
 * element is also checked once mounted.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
  label,
  sizes = "100vw",
  fetchPriority,
}: Props) {
  const photo = isPhoto(src) ? src : null;
  const url = photo ? photo.src : (src as string);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const failed = failedSrc === url;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailedSrc(url);
  }, [url]);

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

  const img = (
    <img
      ref={imgRef}
      src={url}
      alt={alt}
      width={photo?.width}
      height={photo?.height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => setFailedSrc(url)}
      className={imgClassName}
    />
  );
  if (!photo) return img;
  return (
    <picture>
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <source type="image/webp" srcSet={photo.webp} sizes={sizes} />
      {img}
    </picture>
  );
}
