/**
 * Shared framing for the hero poster (<img>) and the 3D camera, so the scene's resting view
 * is exactly the poster at any screen size. Two compositions:
 *
 * - "stage" (screen at least as wide as tall): the whole façade stands full height on the
 *   right, its edges fading into the forest-green hero; the text sits on the green at left.
 * - "cover" (portrait screens): the façade fills the hero, like a full-bleed photo.
 *
 * The CSS in CinematicHero (.vh-poster) implements the same numbers; keep them in sync.
 */

export const STAGE = {
  /** Image height as a share of the hero height. */
  height: 1.06,
  /** Horizontal centre of the image, as a share of the hero width. */
  x: 0.66,
  /** Edge fades, as a share of the image width (sides) and height (top). */
  fadeSide: 0.16,
  fadeTop: 0.12,
} as const;

export const COVER = { x: 0.5, y: 0.41, zoom: 1.1 } as const;

/** Same test as the CSS media query `(min-aspect-ratio: 1/1)`, which uses the viewport. */
export const isStage = (viewportW: number, viewportH: number) => viewportW >= viewportH;

export type Framing = {
  mode: "stage" | "cover";
  /** Half-tangent of the render camera's vertical field of view, in units of the image's. */
  tanY: number;
  /** Offset of the image centre from the camera axis, in the same units (x right, y up). */
  shiftX: number;
  shiftY: number;
  /** How far the opening shot looks up at the start, in the same units. */
  lift: number;
};

/**
 * All values are relative to the image's own half-tangent: the image spans [-1, 1] vertically
 * and [-imageAspect, imageAspect] horizontally when tanY = 1.
 */
export function frame(imageAspect: number, heroW: number, heroH: number, stage: boolean): Framing {
  const view = heroW / heroH;
  if (stage) {
    const tanY = 1 / STAGE.height;
    return {
      mode: "stage",
      tanY,
      shiftX: (2 * STAGE.x - 1) * tanY * view,
      shiftY: 0,
      lift: 0.22,
    };
  }
  // object-fit: cover with object-position COVER.x/y, then transform: scale(COVER.zoom)
  const fH = Math.min(1, imageAspect / view);
  const fW = Math.min(1, view / imageAspect);
  const cy = (1 - fH) * COVER.y + fH / 2;
  const cx = (1 - fW) * COVER.x + fW / 2;
  const tanY = fH / COVER.zoom;
  const cyStart = Math.max(tanY / 2 + 0.015, cy - 0.22);
  return {
    mode: "cover",
    tanY,
    shiftX: -(cx - 0.5) * 2 * imageAspect,
    shiftY: (cy - 0.5) * 2,
    lift: (cy - cyStart) * 2,
  };
}
