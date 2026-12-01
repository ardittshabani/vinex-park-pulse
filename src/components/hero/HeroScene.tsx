/**
 * A Vinex Park render, rebuilt in 3D (camera projection) in plain WebGL2.
 *
 * One object: a grid pushed back along each camera ray by a depth map estimated from the
 * render itself (scripts/make-depth-map.py). Seen from its resting position the image is the
 * render, pixel for pixel; when the camera moves, near and far parts separate with real
 * parallax. No geometry is invented. Per-photo depth range and shot: ./presets.ts.
 *
 * The render already carries its own sunlight, shadows and reflections, so the shader grades
 * that light instead of relighting it: depth of field, distance haze, a warm glint that travels
 * across the scene during the opening, vignette and fine grain.
 *
 * Plain WebGL (one program, one draw call) keeps this lazily loaded chunk to a few kilobytes,
 * instead of the ~250 KB that React Three Fiber and three.js add for the same picture.
 * Frames are drawn on demand: during the opening and while the pointer moves the camera,
 * never once settled, off screen or in a hidden tab.
 */
import { useEffect, useRef } from "react";
import { frame, isStage, STAGE } from "./framing";
import type { ScenePreset } from "./presets";

export type HeroSceneProps = {
  /** The hero element: its size frames the shot and its pointer moves drive the camera. */
  host: HTMLElement;
  colorUrl: string;
  preset: ScenePreset;
  imageAspect: number;
  playIntro: boolean;
  /** Smaller screens: lower resolution, coarser mesh, no depth of field. */
  lite: boolean;
  /** Hero background (forest green) as 0..1 RGB: a portrait image's edges fade into it. */
  background: [number, number, number];
  onReady: () => void;
  onFail: () => void;
};

// Mapping camera: the render's own vertical field of view.
const MAP_TAN_Y = Math.tan((46 * Math.PI) / 180 / 2);
// Automatic camera motion stays under 5 s (WCAG 2.2.2 asks for a pause control beyond that).
const INTRO = 4.8; // seconds
const ROLL_FROM = -0.012; // a hint of tilt at the start that levels out

const VERT = /* glsl */ `#version 300 es
precision highp float;
in vec2 aUv;
uniform sampler2D uDepth;
uniform mat4 uViewProj;
uniform vec2 uTan;
uniform vec2 uRange;
uniform vec2 uShift;    // image centre offset from the camera axis, in image half-tangents
out vec2 vUv;
out float vDist;
void main() {
  vUv = aUv;
  float d = texture(uDepth, aUv).r;                  // 1 near .. 0 far (inverse depth)
  float dist = 1.0 / mix(1.0 / uRange.y, 1.0 / uRange.x, d);
  vec3 ray = vec3(((aUv.x - 0.5) * 2.0 * uTan.x / uTan.y + uShift.x) * uTan.y, ((aUv.y - 0.5) * 2.0 + uShift.y) * uTan.y, -1.0);
  vDist = dist;
  gl_Position = uViewProj * vec4(ray * dist, 1.0);
}`;

const FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uColor;
uniform vec2 uRes;
uniform float uTime;
uniform float uFocus;
uniform float uAperture;
uniform float uFog;
uniform float uExposure;
uniform float uGlint;     // position of the travelling glint, 0..1 across the screen
uniform float uGlintAmt;  // its strength
uniform float uFar;
uniform vec3 uBg;         // hero background
uniform vec3 uFade;       // side fade, top fade (shares of the image), on/off
in vec2 vUv;
in float vDist;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec2 screen = gl_FragCoord.xy / uRes;

  // Depth of field from the inverse-depth distance to the focus plane.
  float coc = clamp(abs(1.0 / vDist - 1.0 / uFocus) * uAperture, 0.0, 1.0);
  vec3 c;
  if (coc < 0.04) {
    c = texture(uColor, vUv).rgb;
  } else {
    float bias = coc * 3.2;
    vec2 r = vec2(coc * 0.006, coc * 0.006 * uRes.x / uRes.y);
    c  = texture(uColor, vUv, bias).rgb * 0.28;
    c += texture(uColor, vUv + r * vec2( 1.0,  0.2), bias).rgb * 0.18;
    c += texture(uColor, vUv + r * vec2(-0.6,  0.9), bias).rgb * 0.18;
    c += texture(uColor, vUv + r * vec2(-0.7, -0.8), bias).rgb * 0.18;
    c += texture(uColor, vUv + r * vec2( 0.4, -1.0), bias).rgb * 0.18;
  }

  float sky = smoothstep(uFar * 0.7, uFar * 0.95, vDist);

  // Warm light travelling across the scene, strongest on bright surfaces.
  float along = dot(screen, normalize(vec2(1.0, 0.42)));
  float band = exp(-pow((along - uGlint) / 0.07, 2.0));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c += vec3(1.0, 0.84, 0.58) * band * (0.08 + 0.22 * lum) * (1.0 - sky) * uGlintAmt;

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

  // Stage composition: a portrait render's edges fade into the hero's forest green
  // (same ramps as the poster's CSS mask).
  float side = clamp(vUv.x / uFade.x, 0.0, 1.0) * clamp((1.0 - vUv.x) / uFade.x, 0.0, 1.0);
  float top = clamp((1.0 - vUv.y) / uFade.y, 0.0, 1.0);
  c = mix(uBg, c, mix(1.0, side * top, uFade.z));
  outColor = vec4(c, 1.0);
}`;

// ---------- small math helpers ----------
type V3 = [number, number, number];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function perspective(tanHalfY: number, aspect: number, near: number, far: number) {
  const f = 1 / tanHalfY;
  const nf = 1 / (near - far);
  return [
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) * nf,
    -1,
    0,
    0,
    2 * far * near * nf,
    0,
  ];
}

function lookAt(eye: V3, target: V3, roll: number) {
  let zx = eye[0] - target[0],
    zy = eye[1] - target[1],
    zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz);
  zx /= len;
  zy /= len;
  zz /= len;
  const ux = Math.sin(roll),
    uy = Math.cos(roll),
    uz = 0;
  let xx = uy * zz - uz * zy,
    xy = uz * zx - ux * zz,
    xz = ux * zy - uy * zx;
  len = Math.hypot(xx, xy, xz);
  xx /= len;
  xy /= len;
  xz /= len;
  const yx = zy * xz - zz * xy,
    yy = zz * xx - zx * xz,
    yz = zx * xy - zy * xx;
  return [
    xx,
    yx,
    zx,
    0,
    xy,
    yy,
    zy,
    0,
    xz,
    yz,
    zz,
    0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1,
  ];
}

function multiply(a: number[], b: number[]) {
  const o = new Float32Array(16);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      o[j * 4 + i] =
        a[i] * b[j * 4] +
        a[4 + i] * b[j * 4 + 1] +
        a[8 + i] * b[j * 4 + 2] +
        a[12 + i] * b[j * 4 + 3];
  return o;
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

/**
 * Runs the scene in a fresh canvas inside `container`; returns a function that stops it, frees
 * the GPU resources and removes the canvas. A new canvas per run means a remount (React's
 * development double-run included) never inherits a released context.
 */
function run(container: HTMLElement, o: HeroSceneProps): () => void {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  container.appendChild(canvas);
  const context = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    depth: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) {
    canvas.remove();
    o.onFail();
    return () => {};
  }
  const gl: WebGL2RenderingContext = context;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const program = gl.createProgram()!;
  try {
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(program) ?? "link");
  } catch {
    gl.deleteProgram(program);
    canvas.remove();
    o.onFail();
    return () => {};
  }
  gl.useProgram(program);

  // Grid mesh: lighter on phones.
  const cols = o.lite ? 96 : 160;
  const rows = Math.max(8, Math.round(cols / o.imageAspect));
  const uvs = new Float32Array((cols + 1) * (rows + 1) * 2);
  for (let y = 0, k = 0; y <= rows; y++)
    for (let x = 0; x <= cols; x++) {
      uvs[k++] = x / cols;
      uvs[k++] = y / rows;
    }
  const IndexArray = (cols + 1) * (rows + 1) > 65535 ? Uint32Array : Uint16Array;
  const idx = new IndexArray(cols * rows * 6);
  for (let y = 0, k = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const a = y * (cols + 1) + x,
        b = a + 1,
        c = a + cols + 1,
        d = c + 1;
      idx.set([a, b, d, a, d, c], k);
      k += 6;
    }
  const indexType = IndexArray === Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "aUv");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const U = {
    depth: u("uDepth"),
    color: u("uColor"),
    viewProj: u("uViewProj"),
    tan: u("uTan"),
    range: u("uRange"),
    shift: u("uShift"),
    res: u("uRes"),
    time: u("uTime"),
    focus: u("uFocus"),
    aperture: u("uAperture"),
    fog: u("uFog"),
    exposure: u("uExposure"),
    glint: u("uGlint"),
    glintAmt: u("uGlintAmt"),
    far: u("uFar"),
    bg: u("uBg"),
    fade: u("uFade"),
  };
  const { preset } = o;
  gl.uniform2f(U.tan, MAP_TAN_Y * o.imageAspect, MAP_TAN_Y);
  gl.uniform2f(U.range, preset.near, preset.far);
  gl.uniform1f(U.far, preset.far);
  gl.uniform1f(U.glintAmt, preset.glint);
  gl.uniform3f(U.bg, ...o.background);
  gl.uniform1i(U.color, 0);
  gl.uniform1i(U.depth, 1);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(o.background[0], o.background[1], o.background[2], 1);

  const textures: WebGLTexture[] = [];
  const upload = (unit: number, img: HTMLImageElement, mips: boolean) => {
    const tex = gl.createTexture()!;
    textures.push(tex);
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR,
    );
    if (mips) {
      gl.generateMipmap(gl.TEXTURE_2D);
      const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    }
  };

  let disposed = false;
  let ready = false;
  let raf = 0;
  let visible = true;
  const cleanups: (() => void)[] = [];

  // ---------- sizing: DPR capped at 2 (1.5 on phones) ----------
  let width = 1,
    height = 1;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, o.lite ? 1.5 : 2);
    width = Math.max(1, Math.round(o.host.clientWidth * dpr));
    height = Math.max(1, Math.round(o.host.clientHeight * dpr));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(U.res, width, height);
    request();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(o.host);
  cleanups.push(() => ro.disconnect());

  // ---------- input and visibility ----------
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = o.host.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    request();
  };
  const onLeave = () => {
    pointer.tx = 0;
    pointer.ty = 0;
    request();
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    request();
  });
  const onVisibility = () => request();
  const onLost = (e: Event) => {
    e.preventDefault();
    disposed = true;
    cancelAnimationFrame(raf);
    o.onFail();
  };
  o.host.addEventListener("pointermove", onMove);
  o.host.addEventListener("pointerleave", onLeave);
  io.observe(o.host);
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", onLost);
  cleanups.push(() => {
    o.host.removeEventListener("pointermove", onMove);
    o.host.removeEventListener("pointerleave", onLeave);
    io.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", onLost);
  });

  // ---------- frames ----------
  const intro = o.playIntro ? INTRO : 0;
  let start = 0;
  let last = 0;
  let drawn = 0;
  let slow = 0;

  function request() {
    if (raf || disposed || !ready || !visible || document.hidden) return;
    raf = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    raf = 0;
    if (disposed || !visible || document.hidden) return;
    if (!start) start = last = now;
    const delta = Math.min(0.1, (now - last) / 1000);
    last = now;
    const t = (now - start) / 1000;

    // Watchdog: a device that cannot hold a steady frame rate in the opening gets the still.
    if (t < intro && drawn < 40 && drawn > 1 && delta > 0.045) slow++;
    if (drawn === 40 && slow > 18) {
      disposed = true;
      o.onFail();
      return;
    }

    const stage = o.imageAspect < 1 && isStage(window.innerWidth, window.innerHeight);
    const f = frame(o.imageAspect, o.host.clientWidth, o.host.clientHeight, stage);
    const p = intro ? easeInOut(clamp01(t / intro)) : 1;
    const pe = intro ? easeOut(clamp01(t / (intro * 0.6))) : 1;
    const q = 1 - p;

    const ease = 1 - Math.exp(-delta * 2.8);
    pointer.x += (pointer.tx - pointer.x) * ease;
    pointer.y += (pointer.ty - pointer.y) * ease;
    const settle = intro ? clamp01((t - intro * 0.55) / (intro * 0.45)) : 1;

    // Camera: resting view sits at the origin looking straight ahead (the poster, exactly).
    // The opening starts from the preset's position and look and travels back to rest; the
    // aim follows the base path (not the mouse), so the settled view orbits a fixed point.
    const [ex, ey, ez] = preset.eyeFrom;
    const aim = preset.focus.to;
    const eye: V3 = [
      ex * q + settle * pointer.x * 0.32,
      ey * q + settle * -pointer.y * 0.12,
      ez * q,
    ];
    const target: V3 = [
      ex * q + preset.lookFrom[0] * q * aim,
      ey * q + (preset.lookFrom[1] + f.lift * MAP_TAN_Y) * q * aim,
      -aim,
    ];
    const aspect = width / height;
    const view = lookAt(eye, target, ROLL_FROM * q);
    const proj = perspective(MAP_TAN_Y * f.tanY, aspect, 0.05, 60);
    gl.uniformMatrix4fv(U.viewProj, false, multiply(proj, view));

    gl.uniform2f(U.shift, f.shiftX, f.shiftY);
    gl.uniform3f(U.fade, STAGE.fadeSide, STAGE.fadeTop, stage ? 1 : 0);
    gl.uniform1f(U.time, t);
    gl.uniform1f(U.focus, lerp(preset.focus.from, preset.focus.to, p));
    gl.uniform1f(U.aperture, o.lite ? 0 : lerp(preset.aperture.from, preset.aperture.to, p));
    gl.uniform1f(U.fog, lerp(preset.fog.from, preset.fog.to, p));
    gl.uniform1f(U.exposure, lerp(preset.exposure.from, preset.exposure.to, pe));
    gl.uniform1f(
      U.glint,
      intro ? lerp(-0.25, 1.45, clamp01((t - intro * 0.35) / (intro * 0.6))) : -1,
    );

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, idx.length, indexType, 0);
    drawn++;
    if (drawn === 2) o.onReady();

    // Keep drawing only while something is moving.
    const moving =
      t < intro + 0.2 ||
      drawn < 2 ||
      Math.abs(pointer.tx - pointer.x) > 0.001 ||
      Math.abs(pointer.ty - pointer.y) > 0.001;
    if (moving) request();
  }

  Promise.all([loadImage(o.colorUrl), loadImage(preset.depthUrl)])
    .then(([color, depth]) => {
      if (disposed) return;
      upload(0, color, true);
      upload(1, depth, false);
      ready = true;
      resize();
    })
    .catch(() => !disposed && o.onFail());

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    cleanups.forEach((fn) => fn());
    textures.forEach((tex) => gl.deleteTexture(tex));
    gl.deleteBuffer(vbo);
    gl.deleteBuffer(ibo);
    gl.deleteVertexArray(vao);
    gl.deleteProgram(program);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
}

/** Container for the hero scene's canvas. Decorative: the real headline and links are HTML. */
export function HeroScene(props: HeroSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const latest = useRef(props);
  latest.current = props;

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    return run(container, {
      ...latest.current,
      onReady: () => latest.current.onReady(),
      onFail: () => latest.current.onFail(),
    });
  }, []);

  return <div ref={ref} aria-hidden="true" className="absolute inset-0" />;
}

export default HeroScene;
