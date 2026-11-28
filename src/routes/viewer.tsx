import { createFileRoute } from "@tanstack/react-router";
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";

// Same default as Viewer3D; duplicated so this route never imports three.js eagerly.
const DEFAULT_MODEL =
  "https://threejs.org/examples/models/gltf/DamagedHelmet/glTF-Binary/DamagedHelmet.glb";

/** True when the first bytes of a download look like the model format its URL implies. */
function matchesFormat(src: string, head: Uint8Array | undefined): boolean {
  if (!head || head.length === 0) return false;
  const path = src.toLowerCase().split("?")[0];
  if (path.endsWith(".obj")) {
    // OBJ is plain text; reject binary data.
    return !head.subarray(0, 512).some((b) => b === 0);
  }
  if (path.endsWith(".gltf")) {
    // glTF JSON starts with an object.
    return new TextDecoder().decode(head.subarray(0, 64)).trimStart().startsWith("{");
  }
  // Binary glTF starts with the ASCII magic "glTF".
  return head.length >= 4 && head[0] === 0x67 && head[1] === 0x6c && head[2] === 0x54 && head[3] === 0x46;
}

// Lazy-load the viewer so Three.js never ends up in the SSR bundle.
const Viewer3D = lazy(() =>
  import("@/components/Viewer3D").then((m) => ({ default: m.Viewer3D }))
);

// A model that fails to download or parse must not take the whole page down.
class ViewerErrorBoundary extends Component<
  { children: ReactNode; resetKey: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(prev: { resetKey: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (this.state.failed) {
      return (
        <div
          role="alert"
          className="w-full h-[70vh] min-h-[420px] rounded-lg bg-charcoal/40 border border-border flex flex-col items-center justify-center gap-3 px-6 text-center text-cream/70"
        >
          <div className="text-xs uppercase tracking-[0.22em] text-gold">Model could not be loaded</div>
          <p className="text-sm max-w-sm">
            Check that the link points to a public .glb, .gltf or .obj file, then try again.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export const Route = createFileRoute("/viewer")({
  head: () => ({
    meta: [
      { title: "3D Viewer — Vinex Park" },
      // Not part of the public site navigation yet, so keep it out of search results.
      { name: "robots", content: "noindex" },
      {
        name: "description",
        content:
          "Interactive 3D model viewer with lighting, view-mode and animation controls. Supports .glb, .gltf and .obj.",
      },
      { property: "og:title", content: "3D Viewer — Vinex Park" },
      { property: "og:description", content: "Explore architectural models in the interactive Vinex Park 3D viewer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/viewer" }],
  }),
  component: ViewerPage,
});

function ViewerPage() {
  const [url, setUrl] = useState<string | undefined>(undefined);
  const [input, setInput] = useState("");
  const activeSrc = url ?? DEFAULT_MODEL;
  const [check, setCheck] = useState<"checking" | "ready" | "error">("checking");

  // Confirm the model is reachable before the 3D canvas mounts. A bad link then
  // shows a message and never starts a render that has to be torn down mid-flight.
  useEffect(() => {
    const controller = new AbortController();
    setCheck("checking");
    (async () => {
      try {
        const res = await fetch(activeSrc, { signal: controller.signal, headers: { Accept: "*/*" } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        // Read only the first bytes and confirm they match the format the viewer expects.
        const reader = res.body?.getReader();
        const first = reader ? (await reader.read()).value : undefined;
        await reader?.cancel();
        if (!matchesFormat(activeSrc, first)) throw new Error("Not a model file");
        setCheck("ready");
      } catch {
        if (controller.signal.aborted) return; // superseded by a newer URL or unmounted
        setCheck("error");
      }
    })();
    return () => controller.abort();
  }, [activeSrc]);

  // Accept local file uploads (creates an object URL the viewer can load).
  const onFile = (file: File | null) => {
    if (!file) return;
    const blob = URL.createObjectURL(file);
    setUrl(blob);
    setInput(file.name);
  };

  return (
    <div className="bg-background">
      {/* Header and footer come from the root layout. */}
      <div className="container-luxe pt-32 pb-24">
        <div className="max-w-3xl">
          <div className="eyebrow">Interactive</div>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">3D Model Viewer</h1>
          <p className="mt-4 text-foreground/70 max-w-xl">
            Inspect any .glb, .gltf or .obj model. Drag to rotate, scroll to
            zoom, right-click (or two-finger) to pan. Adjust lighting and
            switch between solid, wireframe and transparent modes.
          </p>
        </div>

        {/* Source picker */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <input
            type="url"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste a .glb / .gltf / .obj URL"
            className="flex-1 bg-charcoal/40 border border-border rounded-md px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold"
          />
          <button
            onClick={() => input && setUrl(input)}
            className="px-5 py-2.5 text-xs uppercase tracking-[0.18em] bg-gold text-charcoal hover:bg-gold/90 rounded-md"
          >
            Load URL
          </button>
          <label className="px-5 py-2.5 text-xs uppercase tracking-[0.18em] border border-stone-warm text-stone-warm hover:bg-gold hover:text-charcoal rounded-md cursor-pointer text-center">
            Upload file
            <input
              type="file"
              accept=".glb,.gltf,.obj"
              className="hidden"
              onChange={(e) => onFile(e.target.files?.[0] ?? null)}
            />
          </label>
        </div>

        <div className="mt-6">
          {check === "error" ? (
            <div
              role="alert"
              className="w-full h-[70vh] min-h-[420px] rounded-lg bg-charcoal/40 border border-border flex flex-col items-center justify-center gap-3 px-6 text-center text-cream/70"
            >
              <div className="text-xs uppercase tracking-[0.22em] text-gold">Model could not be loaded</div>
              <p className="text-sm max-w-sm">
                Check that the link points to a public .glb, .gltf or .obj file, then try again.
              </p>
            </div>
          ) : check === "checking" ? (
            <div className="w-full h-[70vh] min-h-[420px] rounded-lg bg-charcoal/40 border border-border flex items-center justify-center text-cream/60 text-xs uppercase tracking-[0.22em]">
              Checking model…
            </div>
          ) : (
            <ViewerErrorBoundary resetKey={activeSrc}>
              <Suspense
                fallback={
                  <div className="w-full h-[70vh] min-h-[420px] rounded-lg bg-charcoal/40 border border-border flex items-center justify-center text-cream/60 text-xs uppercase tracking-[0.22em]">
                    Initialising 3D engine…
                  </div>
                }
              >
                <Viewer3D src={activeSrc} />
              </Suspense>
            </ViewerErrorBoundary>
          )}
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6 text-sm text-foreground/70">
          <div>
            <div className="text-stone-warm text-[10px] uppercase tracking-[0.22em] mb-2">Formats</div>
            <p>Drop in any <code>.glb</code>, <code>.gltf</code> or <code>.obj</code>. Binary GLB is recommended for fastest load.</p>
          </div>
          <div>
            <div className="text-stone-warm text-[10px] uppercase tracking-[0.22em] mb-2">Controls</div>
            <p>Mouse drag rotates, wheel zooms, right-drag pans. On touch: one finger rotates, two fingers pinch &amp; pan.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
