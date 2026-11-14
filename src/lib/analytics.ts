type EventName = "inquiry_submitted" | "whatsapp_click" | "phone_click" | "brochure_download" | "unit_viewed";
declare global { interface Window { gtag?: (...args: unknown[]) => void; plausible?: (name: string, options?: {props:Record<string,string>}) => void } }
// Inactive by default; analytics consent must be granted by the site's consent integration.
export function trackEvent(name: EventName, props: Record<string,string> = {}) {
  if (typeof window === "undefined" || window.localStorage.getItem("vinex-analytics-consent") !== "granted") return;
  if (import.meta.env.VITE_ANALYTICS_PROVIDER === "ga4") window.gtag?.("event", name, props);
  if (import.meta.env.VITE_ANALYTICS_PROVIDER === "plausible") window.plausible?.(name,{props});
}