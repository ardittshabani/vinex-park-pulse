import { useEffect, useRef, useState } from "react";

/**
 * For section drawings that draw themselves once when scrolled into view.
 *
 * `armed` hides the drawing (only when JavaScript runs and motion is allowed, and only if the
 * drawing starts below the fold); `run` starts the sequence once it is properly in view.
 * Without JavaScript, with reduced motion, or already on screen, the finished drawing shows.
 *
 * `replay(id)` restarts one part of the sequence from a toggle: it clears and then re-sets the
 * value on the next frames, so CSS keyed on it starts fresh.
 */
export function useDrawOnView<T extends Element, P extends string>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [armed, setArmed] = useState(false);
  const [run, setRun] = useState(false);
  const [play, setPlay] = useState<P | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return; // already on screen: no replay
    setArmed(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const replay = (id: P | null) => {
    setPlay(null);
    if (id) requestAnimationFrame(() => requestAnimationFrame(() => setPlay(id)));
  };

  return { ref, armed, run, play, replay };
}

/**
 * Copies `@keyframes name {…}` blocks under `name-r`, for replays: an animation whose name does
 * not change is not restarted by the browser. Matches one-line blocks and multi-line blocks
 * that end with a line holding only "}".
 */
export function replayKeyframes(css: string, names: string[]) {
  const re = new RegExp(
    `@keyframes (${names.join("|")}) \\{(?:[^\\n]*\\}(?=\\n)|\\n[\\s\\S]*?\\n\\})`,
    "g",
  );
  return (css.match(re) ?? [])
    .map((k) => k.replace(/@keyframes ([\w-]+)/, "@keyframes $1-r"))
    .join("\n");
}
