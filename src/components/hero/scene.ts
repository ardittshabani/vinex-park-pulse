/**
 * Cinematic hero scene: the real park render, rebuilt in 3D by camera projection.
 *
 * A grid mesh is pushed back along each camera ray by the depth map (estimated from the
 * render itself, see scripts/make-depth-map.py), so the picture is exactly the render when
 * seen from where it was "shot", and gains true parallax when the camera moves. Nothing is
 * modelled or invented: every pixel comes from the original image.
 *
 * One draw call, raw WebGL2 (no three.js) to keep this lazily loaded chunk a few kilobytes.
 * The fragment shader does the "post": rack-focus depth of field, distance haze, drifting
 * cloud shadows, a warm sun glow, colour grade, vignette and fine grain.
 */

export type SceneOptions = {
  canvas: HTMLCanvasElement;
  /** Element whose size and pointer position drive the canvas. */
  host: HTMLElement;
  colorUrl: string;
  depthUrl: string;
  /** Aspect ratio of the source render (width / height). */
  imageAspect: number;
  /** Seconds since the curtain started; the intro is skipped if the scene arrives late. */
  playIntro: boolean;
  onFirstFrame: () => void;
  onFail: () => void;
};

const VERT = /* glsl */ `#version 300 es
precision highp float;
in vec2 aUv;
uniform sampler2D uDepth;
uniform mat4 uViewProj;
uniform vec2 uTan;      // half-tangents of the projection the render was "shot" with
uniform vec2 uRange;    // near, far distance
out vec2 vUv;
out float vDist;
out vec3 vWorld;
void main() {
  vUv = aUv;
  float d = texture(uDepth, aUv).r;                      // 1 near .. 0 far (inverse depth)
  float dist = 1.0 / mix(1.0 / uRange.y, 1.0 / uRange.x, d);
  vec3 ray = vec3((aUv.x * 2.0 - 1.0) * uTan.x, (aUv.y * 2.0 - 1.0) * uTan.y, -1.0);
  vec3 p = ray * dist;
  vDist = dist;
  vWorld = p;
  gl_Position = uViewProj * vec4(p, 1.0);
}`;

const FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
in float vDist;
in vec3 vWorld;
uniform sampler2D uColor;
uniform vec2 uRes;
uniform float uTime;
uniform float uFocus;     // focus distance
uniform float uAperture;  // depth-of-field strength
uniform float uFog;       // haze density
uniform float uExposure;
uniform float uShadow;    // cloud-shadow strength
uniform vec2 uSun;        // sun glow position, screen uv
uniform float uFar;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return v;
}

void main() {
  vec2 screen = gl_FragCoord.xy / uRes;

  // Depth of field: circle of confusion from the inverse-depth difference to the focus plane.
  float coc = clamp(abs(1.0 / vDist - 1.0 / uFocus) * uAperture, 0.0, 1.0);
  vec3 c;
  if (coc < 0.04) {
    c = texture(uColor, vUv).rgb;
  } else {
    float bias = coc * 3.5;
    vec2 r = vec2(coc * 0.007, coc * 0.007 * uRes.x / uRes.y);
    c  = texture(uColor, vUv, bias).rgb * 0.28;
    c += texture(uColor, vUv + r * vec2( 1.0,  0.2), bias).rgb * 0.18;
    c += texture(uColor, vUv + r * vec2(-0.6,  0.9), bias).rgb * 0.18;
    c += texture(uColor, vUv + r * vec2(-0.7, -0.8), bias).rgb * 0.18;
    c += texture(uColor, vUv + r * vec2( 0.4, -1.0), bias).rgb * 0.18;
  }

  float sky = smoothstep(uFar * 0.72, uFar * 0.95, vDist);

  // Cloud shadows drifting across the ground plane (world space, so they follow the terrain).
  float n = fbm(vWorld.xz * 0.22 + vec2(uTime * 0.035, uTime * 0.012));
  float shade = mix(1.0 - uShadow, 1.0 + uShadow * 0.35, smoothstep(0.38, 0.68, n));
  c *= mix(shade, 1.0, sky);

  // Warm sun glow from the upper right, strongest on the far trees and sky.
  float sun = exp(-length((screen - uSun) * vec2(uRes.x / uRes.y, 1.0)) * 2.6);
  c += vec3(1.0, 0.82, 0.55) * sun * 0.14 * (0.35 + 0.65 * smoothstep(5.0, uFar, vDist));

  // Atmospheric haze grows with distance.
  float fog = 1.0 - exp(-max(vDist - 3.2, 0.0) * uFog);
  c = mix(c, vec3(0.84, 0.89, 0.88), fog * 0.85);

  // Grade: exposure, green-tinted shadows, warm highlights, gentle filmic contrast.
  c *= uExposure;
  c = c * vec3(1.02, 1.0, 0.985) + vec3(0.008, 0.02, 0.014) * (1.0 - c);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, 0.95);
  c = clamp(c, 0.0, 1.0);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);

  // Lens: vignette and fine moving grain.
  vec2 v = screen - 0.5;
  c *= 1.0 - dot(v, v) * 0.45;
  c += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.028;

  outColor = vec4(c, 1.0);
}`;

// ---------- small math helpers ----------
type V3 = [number, number, number];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function perspective(tanHalfY: number, aspect: number, near: number, far: number) {
  const f = 1 / tanHalfY;
  const nf = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
}

function lookAt(eye: V3, target: V3, roll: number) {
  let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz);
  zx /= len; zy /= len; zz /= len;
  const up: V3 = [Math.sin(roll), Math.cos(roll), 0];
  let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz);
  xx /= len; xy /= len; xz /= len;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1,
  ]);
}

function multiply(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3];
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

// ---------- choreography ----------
/** Mapping camera: the render's own vertical field of view. */
const MAP_TAN_Y = Math.tan((40 * Math.PI) / 180 / 2);
const NEAR = 3.0;
const FAR = 15.0;
const INTRO = 7.2; // seconds

// Shot list: begin pushed in low among the foreground benches with shallow focus and morning
// haze, then pull back and rise as focus racks to the park, the haze lifts and the light warms.
const SHOT = {
  eye: { from: [0.32, -0.2, -1.05] as V3, to: [0, 0, 0] as V3 },
  target: { from: [0.5, -0.55, -6.5] as V3, to: [0, 0.08, -9] as V3 },
  roll: { from: 0.022, to: 0 },
  focus: { from: 3.7, to: 7.8 },
  aperture: { from: 2.4, to: 0.55 },
  fog: { from: 0.3, to: 0.012 },
  exposure: { from: 0.6, to: 1.06 },
  shadow: { from: 0.0, to: 0.075 },
};

export function startScene(o: SceneOptions): () => void {
  const gl = o.canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    depth: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
  });
  if (!gl) {
    o.onFail();
    return () => {};
  }

  // Software WebGL (no GPU) would run this shader on the CPU and stall the page: keep the still.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    o.onFail();
    return () => {};
  }

  let disposed = false;
  let raf = 0;
  const cleanups: (() => void)[] = [];

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };

  let program: WebGLProgram;
  try {
    program = gl.createProgram()!;
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "link");
  } catch {
    o.onFail();
    return () => {};
  }
  gl.useProgram(program);

  // Grid mesh: denser on large screens, lighter on phones.
  const small = o.host.clientWidth < 768;
  const cols = small ? 128 : 220;
  const rows = Math.round(cols / o.imageAspect);
  const uvs = new Float32Array((cols + 1) * (rows + 1) * 2);
  for (let y = 0, k = 0; y <= rows; y++)
    for (let x = 0; x <= cols; x++) {
      uvs[k++] = x / cols;
      uvs[k++] = y / rows;
    }
  const idx = new Uint16Array(cols * rows * 6);
  for (let y = 0, k = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const a = y * (cols + 1) + x, b = a + 1, c = a + cols + 1, d = c + 1;
      idx.set([a, b, d, a, d, c], k);
      k += 6;
    }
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
    depth: u("uDepth"), color: u("uColor"), viewProj: u("uViewProj"), tan: u("uTan"), range: u("uRange"),
    res: u("uRes"), time: u("uTime"), focus: u("uFocus"), aperture: u("uAperture"), fog: u("uFog"),
    exposure: u("uExposure"), shadow: u("uShadow"), sun: u("uSun"), far: u("uFar"),
  };
  gl.uniform2f(U.tan, MAP_TAN_Y * o.imageAspect, MAP_TAN_Y);
  gl.uniform2f(U.range, NEAR, FAR);
  gl.uniform1f(U.far, FAR);
  gl.uniform1i(U.color, 0);
  gl.uniform1i(U.depth, 1);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0.09, 0.16, 0.12, 1);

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
    if (mips) {
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    } else {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    }
  };

  // ---------- sizing ----------
  let width = 1, height = 1, aspect = 1, renderTanY = MAP_TAN_Y;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
    width = Math.max(1, Math.round(o.host.clientWidth * dpr));
    height = Math.max(1, Math.round(o.host.clientHeight * dpr));
    o.canvas.width = width;
    o.canvas.height = height;
    aspect = width / height;
    // "Cover" the frame with the render, keeping a margin so camera moves never reach its edges.
    renderTanY = Math.min(MAP_TAN_Y, (MAP_TAN_Y * o.imageAspect) / aspect) * 0.84;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(U.res, width, height);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(o.host);
  cleanups.push(() => ro.disconnect());
  resize();

  // ---------- input ----------
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = o.host.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    wake();
  };
  const onLeave = () => {
    pointer.tx = 0;
    pointer.ty = 0;
  };
  o.host.addEventListener("pointermove", onMove);
  o.host.addEventListener("pointerleave", onLeave);
  cleanups.push(() => {
    o.host.removeEventListener("pointermove", onMove);
    o.host.removeEventListener("pointerleave", onLeave);
  });

  // ---------- run only while visible ----------
  let visible = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    wake();
  });
  io.observe(o.host);
  const onVisibility = () => wake();
  document.addEventListener("visibilitychange", onVisibility);
  cleanups.push(() => {
    io.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
  });

  const onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    o.onFail();
  };
  o.canvas.addEventListener("webglcontextlost", onLost);
  cleanups.push(() => o.canvas.removeEventListener("webglcontextlost", onLost));

  // ---------- frame ----------
  let start = 0;
  let last = 0;
  let lastDraw = 0;
  let firstFrame = true;
  let busyFrames = 0;
  let slowFrames = 0;
  const intro = o.playIntro ? INTRO : 0;

  const frame = (now: number) => {
    raf = 0;
    if (disposed || !visible || document.hidden) return;
    if (!start) start = last = now;
    const interval = now - last;
    const dt = Math.min(0.05, interval / 1000);
    last = now;
    // Watchdog: if the device cannot keep a steady frame rate early on, fall back to the still.
    if (busyFrames < 45 && interval > 0) {
      busyFrames++;
      if (interval > 45) slowFrames++;
      if (busyFrames === 45 && slowFrames > 20) {
        disposed = true;
        o.onFail();
        return;
      }
    }
    const t = (now - start) / 1000;

    const p = intro ? easeInOut(clamp01(t / intro)) : 1;
    const pe = intro ? easeOut(clamp01(t / (intro * 0.55))) : 1;

    // Ease the pointer so the camera follows with weight.
    const k = 1 - Math.exp(-dt * 2.6);
    pointer.x += (pointer.tx - pointer.x) * k;
    pointer.y += (pointer.ty - pointer.y) * k;
    const settle = intro ? clamp01((t - intro * 0.6) / (intro * 0.4)) : 1;
    const idle = t * 0.11;

    const base = lerp3(SHOT.eye.from, SHOT.eye.to, p);
    const eye: V3 = [
      base[0] + settle * (pointer.x * 0.2 + Math.sin(idle) * 0.045),
      base[1] + settle * (-pointer.y * 0.08 + Math.sin(idle * 0.7) * 0.02),
      base[2] + settle * Math.sin(idle * 0.5) * 0.04,
    ];
    const target = lerp3(SHOT.target.from, SHOT.target.to, p);
    const view = lookAt(eye, target, lerp(SHOT.roll.from, SHOT.roll.to, p));
    const proj = perspective(renderTanY, aspect, 0.05, 60);
    gl.uniformMatrix4fv(U.viewProj, false, multiply(proj, view));

    gl.uniform1f(U.time, t);
    gl.uniform1f(U.focus, lerp(SHOT.focus.from, SHOT.focus.to, p));
    gl.uniform1f(U.aperture, lerp(SHOT.aperture.from, SHOT.aperture.to, p));
    gl.uniform1f(U.fog, lerp(SHOT.fog.from, SHOT.fog.to, p));
    gl.uniform1f(U.exposure, lerp(SHOT.exposure.from, SHOT.exposure.to, pe));
    gl.uniform1f(U.shadow, lerp(SHOT.shadow.from, SHOT.shadow.to, p));
    gl.uniform2f(U.sun, 0.78 + Math.sin(t * 0.05) * 0.04, 0.9);

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    lastDraw = now;

    if (firstFrame) {
      firstFrame = false;
      o.onFirstFrame();
    }
    schedule();
  };

  // Full frame rate during the intro and while the pointer is moving; ~30 fps for the slow idle drift.
  const pointerSettled = () => Math.abs(pointer.tx - pointer.x) < 0.002 && Math.abs(pointer.ty - pointer.y) < 0.002;
  const schedule = () => {
    if (raf || disposed) return;
    const t = start ? (performance.now() - start) / 1000 : 0;
    const busy = t < intro + 0.5 || !pointerSettled();
    if (busy) raf = requestAnimationFrame(frame);
    else
      raf = requestAnimationFrame((now) => {
        raf = 0;
        if (now - lastDraw >= 32) frame(now);
        else schedule();
      });
  };
  function wake() {
    if (!disposed && visible && !document.hidden) schedule();
  }

  Promise.all([loadImage(o.colorUrl), loadImage(o.depthUrl)])
    .then(([color, depth]) => {
      if (disposed) return;
      upload(0, color, true);
      upload(1, depth, false);
      wake();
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
  };
}
