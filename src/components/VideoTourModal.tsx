import { useState } from "react";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";

/**
 * "Watch Video Tour" button + modal.
 * Plays `videoSrc` (MP4) when provided; otherwise shows a cinematic
 * fly-over animation of the masterplan render, matching the hero motion.
 */
export function VideoTourModal({ poster, videoSrc }: { poster: string; videoSrc?: string }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full sm:w-auto justify-center inline-flex items-center gap-3 rounded-full px-5 py-3 text-xs uppercase tracking-[0.2em] text-cream hover:text-gold"
      >
        <span className="grid place-items-center size-9 rounded-full border border-cream/50"><Play className="size-3.5 fill-current" /></span>
        {t("Watch video tour")}
      </button>
      <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setPlaying(false); }}>
        <DialogContent className="max-w-5xl w-[95vw] p-0 overflow-hidden border-0 bg-espresso">
          <DialogTitle className="sr-only">{t("Watch video tour")}</DialogTitle>
          <DialogDescription className="sr-only">{t("Aerial tour of the Vinex Park masterplan")}</DialogDescription>
          <div className="relative aspect-video overflow-hidden">
            {videoSrc ? (
              <>
                {playing && <video src={videoSrc} poster={poster} autoPlay loop muted controls playsInline className="absolute inset-0 size-full object-cover animate-in fade-in duration-700" />}
                <div className={`absolute inset-0 transition-opacity duration-700 ${playing ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
                  <img src={poster} alt="" className="absolute inset-0 size-full object-cover tour-flyover" />
                  <div className="absolute inset-0 bg-espresso/60" />
                  <button type="button" onClick={() => setPlaying(true)} aria-label={t("Watch video tour")}
                    className="absolute inset-0 m-auto grid place-items-center size-20 md:size-24 rounded-full bg-gold text-charcoal shadow-2xl transition-transform duration-500 hover:scale-110">
                    <Play className="size-7 fill-current ml-1" />
                  </button>
                </div>
              </>
            ) : (
              open && (
                <>
                  <img src={poster} alt={t("Aerial tour of the Vinex Park masterplan")} className="absolute inset-0 size-full object-cover tour-flyover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 text-cream">
                    <div className="eyebrow !text-gold">Vinex Park · Viti</div>
                    <p className="mt-2 font-display text-2xl md:text-3xl">{t("Where innovation meets nature.")}</p>
                  </div>
                </>
              )
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
