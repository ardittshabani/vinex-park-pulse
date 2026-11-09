import { useEffect } from "react";

/**
 * Fades sections and figures in as they enter the viewport.
 * Re-runs on route change. Respects prefers-reduced-motion (handled in CSS).
 */
export function useScrollReveal(key: string) {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("main section > div, main figure"),
    ).filter((el) => !el.closest("[data-no-reveal]"));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; // already on screen
      el.classList.add("scroll-reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [key]);
}
