import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useLocation,
  Link,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LanguageProvider, useT } from "@/lib/i18n";

function NotFoundComponent() {
  const { t } = useT();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="eyebrow">{t("Error 404")}</div>
        <h1 className="mt-4 font-display text-6xl">{t("Page not found")}</h1>
        <p className="mt-3 text-muted-foreground">{t("The page you're looking for doesn't exist.")}</p>
        <Link to="/" className="mt-8 inline-flex border border-gold text-gold px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-gold hover:text-charcoal transition-all">{t("Return home")}</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div className="max-w-md">
        <h1 className="font-display text-3xl">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try refreshing or head back home.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="bg-charcoal text-cream px-5 py-2.5 text-xs uppercase tracking-[0.18em]">Try again</button>
          <a href="/" className="border border-border px-5 py-2.5 text-xs uppercase tracking-[0.18em]">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Vinex Park — A New Way to Live, Shop & Thrive" },
      { name: "description", content: "Vinex Park: a refined mixed-use destination with luxury residences, an open-air village mall, dining and lifestyle services." },
      { property: "og:title", content: "Vinex Park — A New Way to Live, Shop & Thrive" },
      { property: "og:description", content: "Vinex Park: a refined mixed-use destination with luxury residences, an open-air village mall, dining and lifestyle services." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Vinex Park" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vinex Park — A New Way to Live, Shop & Thrive" },
      { name: "twitter:description", content: "Vinex Park: a refined mixed-use destination with luxury residences, an open-air village mall, dining and lifestyle services." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cde34a4f-bd89-4bd3-863c-210187af7fd6/id-preview-761b3aed--6652d60b-f878-47ed-82c5-39386c88781f.lovable.app-1779973497051.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cde34a4f-bd89-4bd3-863c-210187af7fd6/id-preview-761b3aed--6652d60b-f878-47ed-82c5-39386c88781f.lovable.app-1779973497051.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/vinex-logo.png" },

      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;500;600;700&family=Epilogue:wght@300;400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <SiteHeader transparentOnTop={isHome} />
        <main className="min-h-screen">
          <Outlet />
        </main>
        <SiteFooter />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
