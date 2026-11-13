import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Lazy-load the viewer so Three.js never ends up in the SSR bundle.
const Viewer3D = lazy(() =>
  import("@/components/Viewer3D").then((m) => ({ default: m.Viewer3D }))
);

export const Route = createFileRoute("/viewer")({
  head: () => ({
    meta: [
      { title: "3D Viewer — Vinex Park" },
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

  // Accept local file uploads (creates an object URL the viewer can load).
  const onFile = (file: File | null) => {
    if (!file) return;
    const blob = URL.createObjectURL(file);
    setUrl(blob);
    setInput(file.name);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container-luxe pt-32 pb-24">
        <div className="max-w-3xl">
          <div className="eyebrow text-gold">Interactive</div>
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
          <label className="px-5 py-2.5 text-xs uppercase tracking-[0.18em] border border-gold text-gold hover:bg-gold hover:text-charcoal rounded-md cursor-pointer text-center">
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
          <Suspense
            fallback={
              <div className="w-full h-[70vh] min-h-[420px] rounded-lg bg-charcoal/40 border border-border flex items-center justify-center text-cream/60 text-xs uppercase tracking-[0.22em]">
                Initialising 3D engine…
              </div>
            }
          >
            <Viewer3D src={url} />
          </Suspense>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6 text-sm text-foreground/70">
          <div>
            <div className="text-gold text-[10px] uppercase tracking-[0.22em] mb-2">Formats</div>
            <p>Drop in any <code>.glb</code>, <code>.gltf</code> or <code>.obj</code>. Binary GLB is recommended for fastest load.</p>
          </div>
          <div>
            <div className="text-gold text-[10px] uppercase tracking-[0.22em] mb-2">Controls</div>
            <p>Mouse drag rotates, wheel zooms, right-drag pans. On touch: one finger rotates, two fingers pinch &amp; pan.</p>
          </div>
          <div>
            <div className="text-gold text-[10px] uppercase tracking-[0.22em] mb-2">Replace the demo</div>
            <p>Upload a file above, paste any public URL, or set a default in <code>src/components/Viewer3D.tsx</code>.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
