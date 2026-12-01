/**
 * Per-photo settings for the hero scene: the depth range the depth map spans, where the camera
 * focuses at rest, and the opening shot. Depth maps come from scripts/make-depth-map.py.
 */
import parkDepth from "@/assets/hero/hero-park-depth.webp";
import facadeDepth from "@/assets/hero/facade-depth.webp";

export type ScenePreset = {
  depthUrl: string;
  /** Distances (scene units) of the nearest and farthest points in the depth map. */
  near: number;
  far: number;
  /** Where the camera starts relative to its resting position (x right, y up, z forward is negative). */
  eyeFrom: [number, number, number];
  /** Extra look direction at the start, as tangents (x right, y up). */
  lookFrom: [number, number];
  focus: { from: number; to: number };
  aperture: { from: number; to: number };
  fog: { from: number; to: number };
  exposure: { from: number; to: number };
  /** Strength of the warm light that travels across the scene during the opening. */
  glint: number;
};

/** City park: start low and close among the benches, focused near; pull back and rise as focus moves to the park. */
export const PARK: ScenePreset = {
  depthUrl: parkDepth,
  near: 3,
  far: 15,
  eyeFrom: [0.26, -0.16, -0.9],
  lookFrom: [0.05, -0.05],
  focus: { from: 3.7, to: 7.8 },
  aperture: { from: 2.2, to: 0.45 },
  fog: { from: 0.22, to: 0.012 },
  exposure: { from: 0.62, to: 1.05 },
  glint: 0.6,
};

/** Building façade: start close on the tower crowns; crane down and pull back onto the whole building. */
export const FACADE: ScenePreset = {
  depthUrl: facadeDepth,
  near: 4,
  far: 22,
  eyeFrom: [0, 0, -0.8],
  lookFrom: [0, 0],
  focus: { from: 5.6, to: 7.3 },
  aperture: { from: 1.9, to: 0.35 },
  fog: { from: 0.1, to: 0.012 },
  exposure: { from: 0.72, to: 1.04 },
  glint: 1,
};
