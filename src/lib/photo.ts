/**
 * A photo prepared by scripts/optimize-photos.mjs: AVIF sources with WebP fallbacks
 * at several widths, so each device downloads one file at the size it needs.
 */
export type Photo = {
  /** Largest WebP, used by browsers that ignore <source>. */
  src: string;
  width: number;
  height: number;
  /** srcset of AVIF files, e.g. "a-800.avif 800w, a-1600.avif 1600w". */
  avif: string;
  /** srcset of WebP fallbacks. */
  webp: string;
};

export const isPhoto = (value: unknown): value is Photo =>
  typeof value === "object" && value !== null && "avif" in value && "webp" in value;
