import { SafeImage } from "@/components/SafeImage";
import type { Photo } from "@/lib/photo";

type Props = {
  src: string | Photo;
  alt: string;
  caption?: string;
  aspect?: string; // tailwind aspect ratio class, e.g. "aspect-[16/9]"
  eyebrow?: string;
  priority?: boolean;
  /** Tailwind object-position class, e.g. "object-top" */
  position?: string;
  /** Rendered width, so phones download the small file. Defaults to the full content width. */
  sizes?: string;
};

export function Figure({ src, alt, caption, aspect = "aspect-[16/9]", eyebrow, priority, position = "object-center", sizes = "(min-width: 1280px) 1200px, 100vw" }: Props) {
  return (
    <figure className="w-full">
      <div className={`relative w-full overflow-hidden border border-foreground/10 bg-secondary/40 ${aspect}`}>
        <SafeImage
          src={src}
          alt={alt}
          label={eyebrow}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0"
          imgClassName={`absolute inset-0 size-full object-cover transition-opacity duration-700 figure-drift ${position}`}
        />
      </div>
      {(eyebrow || caption) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-foreground/55">
          {eyebrow && <span className="eyebrow !mt-0">{eyebrow}</span>}
          {caption && <span className="text-[12px] leading-relaxed text-foreground/75">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
