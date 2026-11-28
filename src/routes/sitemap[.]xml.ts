import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { units } from "@/lib/units";
import { penthouses } from "@/lib/penthouses";

interface SitemapEntry { path: string; changefreq?: string; priority?: string; }

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Sitemap URLs must be absolute; use whichever domain is serving the request.
        const BASE_URL = new URL(request.url).origin;
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/mall", changefreq: "weekly", priority: "0.9" },
          { path: "/residences", changefreq: "weekly", priority: "0.9" },
          { path: "/park", changefreq: "monthly", priority: "0.7" },
          { path: "/infrastructure", changefreq: "monthly", priority: "0.7" },
          { path: "/location", changefreq: "monthly", priority: "0.7" },
          { path: "/gallery", changefreq: "monthly", priority: "0.6" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/privacy", changefreq: "yearly", priority: "0.2" },
          ...units.map((u) => ({
            path: `/residences/${u.slug}`,
            changefreq: "monthly",
            priority: "0.6",
          })),
          ...penthouses.map((p) => ({
            path: `/residences/${p.slug}`,
            changefreq: "monthly",
            priority: "0.6",
          })),
        ];
        const urls = entries.map(e =>
          `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
