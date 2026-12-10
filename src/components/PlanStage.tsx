import { useState, type CSSProperties } from "react";
import { Maximize2, Minus, Plus } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

/*
 * A floor plan laid on a dark stage, shown in perspective like a sheet on a table, or flat.
 * The perspective is a CSS tilt of the catalogue's 2D plan, not a 3D model. The tilt from flat
 * plays only when reduced motion is not requested.
 */
const CSS = `
.ps-stage { perspective: 1400px; perspective-origin: 50% 20%; }
.ps-sheet {
  transform-origin: 50% 60%;
  transform: none;
  box-shadow: 0 1px 2px rgb(0 0 0 / .25);
}
.ps-stage[data-tilt="true"] .ps-sheet {
  transform: rotateX(48deg) rotateZ(-28deg) scale(.86);
  box-shadow: -28px 36px 40px rgb(0 0 0 / .45);
}
@media (prefers-reduced-motion: no-preference) {
  .ps-sheet { transition: transform .9s cubic-bezier(.2,.8,.2,1), box-shadow .9s ease; }
  .ps-rise .ps-sheet { animation: ps-rise .9s cubic-bezier(.2,.8,.2,1) both; }
}
@keyframes ps-rise {
  from { opacity: 0; transform: rotateX(60deg) rotateZ(-28deg) scale(.7) translateY(60px); }
}
`;

const toggle = (on: boolean) =>
  `min-h-11 px-4 text-xs uppercase tracking-[0.16em] border transition-colors ${
    on
      ? "bg-cream text-espresso border-cream"
      : "border-cream/30 text-cream/85 hover:border-cream/70"
  }`;

export function PlanStage({
  furnished,
  technical,
  name,
  compact = false,
  rise = false,
}: {
  furnished?: string;
  technical?: string;
  /** Unit name, for alt text and the zoom title. */
  name: string;
  /** Small version without controls, for the floor-plate picker. */
  compact?: boolean;
  /** Play the rise-in when shown (each new key replays it). */
  rise?: boolean;
}) {
  const { t } = useT();
  const [tilt, setTilt] = useState(true);
  const [kind, setKind] = useState<"furnished" | "technical">("furnished");
  const [zoom, setZoom] = useState<number | null>(null);
  const src = (kind === "technical" ? technical : furnished) ?? furnished ?? technical;
  if (!src) return null;
  const label = `${t(kind === "technical" ? "Technical plan" : "Furnished layout")} — ${name}`;

  return (
    <div className={`dark-band overflow-hidden ${compact ? "rounded-sm" : ""}`}>
      <style>{CSS}</style>
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 md:px-6 md:pt-6">
          <div className="flex gap-2" role="group" aria-label={t("View")}>
            <button
              type="button"
              aria-pressed={tilt}
              onClick={() => setTilt(true)}
              className={toggle(tilt)}
            >
              {t("Perspective")}
            </button>
            <button
              type="button"
              aria-pressed={!tilt}
              onClick={() => setTilt(false)}
              className={toggle(!tilt)}
            >
              {t("Plan")}
            </button>
          </div>
          {furnished && technical && (
            <div className="flex gap-2" role="group" aria-label={t("Floor plan")}>
              <button
                type="button"
                aria-pressed={kind === "furnished"}
                onClick={() => setKind("furnished")}
                className={toggle(kind === "furnished")}
              >
                {t("Furnished")}
              </button>
              <button
                type="button"
                aria-pressed={kind === "technical"}
                onClick={() => setKind("technical")}
                className={toggle(kind === "technical")}
              >
                {t("Technical")}
              </button>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setZoom(compact ? 1 : 1.5)}
        className={`ps-stage group relative block w-full cursor-zoom-in ${rise ? "ps-rise" : ""} ${
          compact ? "px-6 py-8" : "px-6 py-12 md:px-16 md:py-20"
        }`}
        data-tilt={tilt}
        aria-label={`${t("Open full size")}: ${label}`}
      >
        <img
          src={src}
          alt={label}
          className={`ps-sheet mx-auto block w-auto bg-white object-contain p-2 ${compact ? "max-h-56" : "max-h-[60vh]"}`}
          fetchPriority={compact ? undefined : "high"}
          decoding="async"
        />
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-cream/10 text-cream/80 group-hover:text-cream">
          <Maximize2 aria-hidden className="size-4" />
        </span>
      </button>
      {!compact && (
        <p className="px-4 pb-4 md:px-6 text-xs text-cream/70">
          {t("Perspective view of the catalogue plan. Tap to open full size.")}
        </p>
      )}

      <Dialog open={zoom !== null} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="max-w-6xl w-[95vw] bg-white p-3 md:p-6">
          <div className="flex items-center justify-between gap-3 pr-8">
            {/* A <p>, not the default <h2>, which phones size as a section heading */}
            <DialogTitle asChild>
              <p className="text-sm leading-snug font-normal text-foreground/75">{label}</p>
            </DialogTitle>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, (z ?? 1) - 0.5))}
                disabled={(zoom ?? 1) <= 1}
                aria-label={t("Zoom out")}
                className="grid size-11 place-items-center border border-foreground/20 disabled:opacity-30"
              >
                <Minus className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, (z ?? 1) + 0.5))}
                disabled={(zoom ?? 1) >= 3}
                aria-label={t("Zoom in")}
                className="grid size-11 place-items-center border border-foreground/20 disabled:opacity-30"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>
          {/* Native scrolling pans the enlarged plan, with a finger or a trackpad. */}
          <div
            className="mt-3 max-h-[78vh] overflow-auto overscroll-contain"
            tabIndex={0}
            aria-label={label}
          >
            <img
              src={src}
              alt={label}
              className="mx-auto block h-auto max-w-none"
              style={{ width: `${(zoom ?? 1) * 100}%` } as CSSProperties}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
