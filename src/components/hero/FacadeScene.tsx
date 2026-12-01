/**
 * The Vinex Park façade, rebuilt in 3D (camera projection) with React Three Fiber.
 *
 * One object: a grid pushed back along each camera ray by a depth map estimated from the
 * render itself (scripts/make-depth-map.py). Seen from its resting position the image is the
 * render, pixel for pixel; when the camera moves, the side towers, the recessed centre block,
 * the sky and the entrance ramp separate with real parallax. No geometry is invented.
 *
 * The render already carries its own sunlight, shadows and reflections, so the shader grades
 * that light instead of relighting it: depth of field, distance haze, a warm glint that
 * travels across the glass during the opening, vignette and fine grain.
 *
 * Rendering is on demand: frames are drawn only during the opening and while the pointer
 * moves the camera, never off screen or in a hidden tab.
 */
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  Color,
  LinearFilter,
  LinearMipmapLinearFilter,
  NoColorSpace,
  PerspectiveCamera,
  PlaneGeometry,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
} from "three";
import { frame, isStage, STAGE } from "./framing";

export type FacadeSceneProps = {
  /** The hero element: its size frames the shot and its pointer moves drive the camera. */
  host: HTMLElement;
  colorUrl: string;
  depthUrl: string;
  imageAspect: number;
  playIntro: boolean;
  /** Smaller screens: lower resolution, coarser mesh, no depth of field. */
  lite: boolean;
  /** Hero background (forest green) as 0..1 RGB: the image's edges fade into it. */
  background: [number, number, number];
  onReady: () => void;
  onFail: () => void;
};

// Mapping camera: the render's own vertical field of view, and the depth range it spans.
const MAP_TAN_Y = Math.tan((46 * Math.PI) / 180 / 2);
const NEAR = 4;
const FAR = 22;
const FACADE_DIST = 7.3; // distance of the centre block, where the camera aims and focuses
const INTRO = 6.5; // seconds

const VERT = /* glsl */ `
uniform sampler2D uDepth;
uniform vec2 uTan;
uniform vec2 uRange;
uniform vec2 uShift;    // image centre offset from the camera axis, in image half-tangents
varying vec2 vUv;
varying float vDist;
void main() {
  vUv = uv;
  float d = texture2D(uDepth, uv).r;                 // 1 near .. 0 far (inverse depth)
  float dist = 1.0 / mix(1.0 / uRange.y, 1.0 / uRange.x, d);
  vec3 ray = vec3(((uv.x - 0.5) * 2.0 * uTan.x / uTan.y + uShift.x) * uTan.y, ((uv.y - 0.5) * 2.0 + uShift.y) * uTan.y, -1.0);
  vDist = dist;
  gl_Position = projectionMatrix * viewMatrix * vec4(ray * dist, 1.0);
}`;

const FRAG = /* glsl */ `
uniform sampler2D uColor;
uniform vec2 uRes;
uniform float uTime;
uniform float uFocus;
uniform float uAperture;
uniform float uFog;
uniform float uExposure;
uniform float uGlint;     // position of the travelling glint, 0..1 across the screen
uniform float uFar;
uniform vec3 uBg;         // hero background
uniform vec3 uFade;       // side fade, top fade (shares of the image), on/off
varying vec2 vUv;
varying float vDist;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec2 screen = gl_FragCoord.xy / uRes;

  // Depth of field from the inverse-depth distance to the focus plane.
  float coc = clamp(abs(1.0 / vDist - 1.0 / uFocus) * uAperture, 0.0, 1.0);
  vec3 c;
  if (coc < 0.04) {
    c = texture2D(uColor, vUv).rgb;
  } else {
    float bias = coc * 3.2;
    vec2 r = vec2(coc * 0.006, coc * 0.006 * uRes.x / uRes.y);
    c  = texture2D(uColor, vUv, bias).rgb * 0.28;
    c += texture2D(uColor, vUv + r * vec2( 1.0,  0.2), bias).rgb * 0.18;
    c += texture2D(uColor, vUv + r * vec2(-0.6,  0.9), bias).rgb * 0.18;
    c += texture2D(uColor, vUv + r * vec2(-0.7, -0.8), bias).rgb * 0.18;
    c += texture2D(uColor, vUv + r * vec2( 0.4, -1.0), bias).rgb * 0.18;
  }

  float sky = smoothstep(uFar * 0.7, uFar * 0.95, vDist);

  // Warm glint travelling across the façade's glass and render, strongest on bright surfaces.
  float along = dot(screen, normalize(vec2(1.0, 0.42)));
  float band = exp(-pow((along - uGlint) / 0.07, 2.0));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c += vec3(1.0, 0.84, 0.58) * band * (0.08 + 0.22 * lum) * (1.0 - sky);

  // Morning haze, thicker with distance.
  float fog = 1.0 - exp(-max(vDist - 4.5, 0.0) * uFog);
  c = mix(c, vec3(0.86, 0.9, 0.9), fog * 0.85);

  // Grade: exposure, forest-tinted shadows, brass-warm highlights, gentle filmic contrast.
  c *= uExposure;
  c = c * vec3(1.025, 1.0, 0.975) + vec3(0.006, 0.022, 0.014) * (1.0 - c);
  c = clamp(c, 0.0, 1.0);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.2);

  vec2 v = screen - 0.5;
  c *= 1.0 - dot(v, v) * 0.42;
  c += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.024;

  // Stage composition: the render's edges fade into the hero's forest green (same ramps as the poster's CSS mask).
  float side = clamp(vUv.x / uFade.x, 0.0, 1.0) * clamp((1.0 - vUv.x) / uFade.x, 0.0, 1.0);
  float top = clamp((1.0 - vUv.y) / uFade.y, 0.0, 1.0);
  c = mix(uBg, c, mix(1.0, side * top, uFade.z));
  gl_FragColor = vec4(c, 1.0);
}`;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Opening shot: tilted up at the sky and tower crowns, a little forward; it cranes down and pulls back. */
const SHOT = {
  z: { from: -0.8, to: 0 },
  focus: { from: 5.6, to: FACADE_DIST },
  aperture: { from: 1.9, to: 0.35 },
  fog: { from: 0.1, to: 0.012 },
  exposure: { from: 0.72, to: 1.04 },
  roll: { from: -0.012, to: 0 },
};

function Facade({
  host,
  colorUrl,
  depthUrl,
  imageAspect,
  playIntro,
  lite,
  background,
  onReady,
  onFail,
}: FacadeSceneProps) {
  const [color, depth] = useLoader(TextureLoader, [colorUrl, depthUrl]);
  const { gl, size, invalidate } = useThree();

  useMemo(() => {
    color.colorSpace = NoColorSpace; // grade in display space; the material writes final colours
    color.generateMipmaps = true;
    color.minFilter = LinearMipmapLinearFilter;
    color.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
    color.needsUpdate = true;
    depth.colorSpace = NoColorSpace;
    depth.generateMipmaps = false;
    depth.minFilter = LinearFilter;
    depth.needsUpdate = true;
  }, [color, depth, gl]);

  const geometry = useMemo(() => {
    const cols = lite ? 90 : 150;
    return new PlaneGeometry(1, 1, cols, Math.round(cols / imageAspect));
  }, [lite, imageAspect]);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        depthWrite: true,
        uniforms: {
          uColor: { value: color },
          uDepth: { value: depth },
          uTan: { value: new Vector2(MAP_TAN_Y * imageAspect, MAP_TAN_Y) },
          uRange: { value: new Vector2(NEAR, FAR) },
          uShift: { value: new Vector2(0, 0) },
          uBg: { value: new Vector3(...background) },
          uFade: { value: new Vector3(STAGE.fadeSide, STAGE.fadeTop, 0) },
          uRes: { value: new Vector2(1, 1) },
          uTime: { value: 0 },
          uFocus: { value: FACADE_DIST },
          uAperture: { value: 0 },
          uFog: { value: 0 },
          uExposure: { value: 1 },
          uGlint: { value: -1 },
          uFar: { value: FAR },
        },
      }),
    [color, depth, imageAspect, background],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  // Pointer: a restrained orbit around the façade, eased so the camera moves with weight.
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const visible = useRef(true);
  const clock = useRef({ start: 0, frames: 0, slow: 0, done: false });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      pointer.current.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.current.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (visible.current) invalidate();
    };
    const onLeave = () => {
      pointer.current.tx = 0;
      pointer.current.ty = 0;
      if (visible.current) invalidate();
    };
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (visible.current) invalidate();
    });
    const onVisibility = () => !document.hidden && visible.current && invalidate();
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    io.observe(host);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [host, invalidate]);

  const eye = useMemo(() => new Vector3(), []);
  const target = useMemo(() => new Vector3(), []);
  const up = useMemo(() => new Vector3(), []);

  useFrame((state, delta) => {
    const k = clock.current;
    const now = performance.now();
    if (!k.start) k.start = now;
    const t = (now - k.start) / 1000;
    const intro = playIntro ? INTRO : 0;

    // Watchdog: a device that cannot hold a steady frame rate in the opening gets the still.
    if (t < intro && k.frames < 40) {
      k.frames++;
      if (delta > 0.045) k.slow++;
      if (k.frames === 40 && k.slow > 18) {
        k.done = true;
        onFail();
        return;
      }
    }
    if (k.done) return;

    const stage = isStage(window.innerWidth, window.innerHeight);
    const f = frame(imageAspect, size.width, size.height, stage);
    const p = intro ? easeInOut(clamp01(t / intro)) : 1;
    const pe = intro ? easeOut(clamp01(t / (intro * 0.6))) : 1;

    const ptr = pointer.current;
    const ease = 1 - Math.exp(-delta * 2.8);
    ptr.x += (ptr.tx - ptr.x) * ease;
    ptr.y += (ptr.ty - ptr.y) * ease;
    const settle = intro ? clamp01((t - intro * 0.55) / (intro * 0.45)) : 1;

    // Camera: resting view sits at the origin looking straight ahead (the poster, exactly).
    // The opening looks up at the tower crowns and travels down and back to it.
    const lookUp = f.lift * (1 - p) * MAP_TAN_Y;
    eye.set(settle * ptr.x * 0.32, settle * -ptr.y * 0.12, lerp(SHOT.z.from, SHOT.z.to, p));
    target.set(0, lookUp * FACADE_DIST, -FACADE_DIST);
    const roll = lerp(SHOT.roll.from, SHOT.roll.to, p);
    up.set(Math.sin(roll), Math.cos(roll), 0);
    const cam = state.camera as PerspectiveCamera;
    cam.position.copy(eye);
    cam.up.copy(up);
    cam.lookAt(target);
    const fov = (2 * Math.atan(MAP_TAN_Y * f.tanY) * 180) / Math.PI;
    if (Math.abs(cam.fov - fov) > 1e-4 || cam.near !== 0.05) {
      cam.fov = fov;
      cam.near = 0.05;
      cam.far = 60;
      cam.updateProjectionMatrix();
    }

    const u = material.uniforms;
    (u.uShift.value as Vector2).set(f.shiftX, f.shiftY);
    (u.uFade.value as Vector3).z = stage ? 1 : 0;
    (u.uRes.value as Vector2).set(state.gl.domElement.width, state.gl.domElement.height);
    u.uTime.value = t;
    u.uFocus.value = lerp(SHOT.focus.from, SHOT.focus.to, p);
    u.uAperture.value = lite ? 0 : lerp(SHOT.aperture.from, SHOT.aperture.to, p);
    u.uFog.value = lerp(SHOT.fog.from, SHOT.fog.to, p);
    u.uExposure.value = lerp(SHOT.exposure.from, SHOT.exposure.to, pe);
    u.uGlint.value = intro ? lerp(-0.25, 1.45, clamp01((t - intro * 0.35) / (intro * 0.6))) : -1;

    if (k.frames === 2 || (!intro && k.frames === 0)) onReady();
    if (!intro) k.frames++;

    // Keep drawing only while something is moving.
    const moving =
      t < intro + 0.2 || Math.abs(ptr.tx - ptr.x) > 0.001 || Math.abs(ptr.ty - ptr.y) > 0.001;
    if (moving && visible.current && !document.hidden) invalidate();
  });

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}

export function FacadeScene(props: FacadeSceneProps) {
  const dprCap = props.lite ? 1.5 : 2;
  return (
    <Canvas
      aria-hidden="true"
      frameloop="demand"
      flat
      dpr={[1, Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, dprCap)]}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 0], fov: 30, near: 0.05, far: 60 }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ gl }) => {
        // Display-space green, so the cleared background matches the page's CSS colour exactly.
        gl.setClearColor(new Color().setRGB(...props.background, SRGBColorSpace));
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          props.onFail();
        });
      }}
    >
      <Suspense fallback={null}>
        <Facade {...props} />
      </Suspense>
    </Canvas>
  );
}

export default FacadeScene;
