import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Loader2 } from "lucide-react";
import { useT } from "@/lib/i18n";
import { askVinex } from "@/lib/assistant.functions";

const SUGGESTIONS = [
  "What apartment sizes are available?",
  "Can I lease a shop in the shopping centre?",
  "What features do the homes include?",
];

/** AI question box answering from Vinex Park website information. */
export function AskVinex() {
  const { t, lang } = useT();
  const ask = useServerFn(askVinex);
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<"unavailable" | "rate_limited" | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (question: string) => {
    if (question.trim().length < 3 || loading) return;
    setLoading(true); setError(null); setAnswer(null);
    try {
      const r = await ask({ data: { question, lang } });
      if (r.answer) setAnswer(r.answer);
      else setError(r.error === "rate_limited" ? "rate_limited" : "unavailable");
    } catch { setError("unavailable"); } finally { setLoading(false); }
  };

  return (
    <section className="container-luxe section-y border-t border-foreground/10">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t("Ask Vinex Park")}</div>
          <h2 className="mt-4 text-3xl md:text-4xl text-balance">{t("Questions about homes or leasing?")}</h2>
          <p className="mt-4 text-foreground/70">{t("Get an instant answer based on our project information. For prices and availability, our team will follow up.")}</p>
        </div>
        <div className="lg:col-span-7">
          <form onSubmit={(e) => { e.preventDefault(); submit(q); }} className="flex flex-col sm:flex-row gap-3">
            <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={800} aria-label={t("Your question")}
              placeholder={t("Type your question…")}
              className="flex-1 bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-foreground" />
            <button type="submit" disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors disabled:opacity-60">
              {loading ? <Loader2 className="size-3.5 animate-spin" /> : <>{t("Ask")} <ArrowRight className="size-3.5" /></>}
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => { setQ(t(s)); submit(t(s)); }}
                className="text-xs border border-foreground/20 px-3 py-1.5 hover:border-foreground/60 transition-colors">{t(s)}</button>
            ))}
          </div>
          <div aria-live="polite">
            {answer && <div className="mt-6 border-l-2 border-primary pl-5 whitespace-pre-line leading-relaxed">{answer}</div>}
            {error && (
              <p className="mt-6 text-destructive text-sm">
                {error === "rate_limited"
                  ? t("You've asked a lot of questions in a short time. Please try again in a few minutes or call +383 44 874 177.")
                  : t("Sorry, the assistant is unavailable right now. Please call +383 44 874 177.")}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
