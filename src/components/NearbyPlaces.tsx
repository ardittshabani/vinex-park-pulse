import { useT } from "@/lib/i18n";

/**
 * Simplified sketch of what surrounds the project. Drawn from the team's own
 * annotations of the site, not from a map screenshot. Not to scale; no distances.
 */
const places = [
  { key: "park", color: "#8fb3c4", title: "City park", body: "Next to the project, on its southern side." },
  { key: "school", color: "#7fa37a", title: "School 1–9", body: "Primary and lower secondary school, next to the park." },
  { key: "medical", color: "#e3c765", title: "Family medical centre", body: "Nearby, on the western side of the project." },
] as const;

export function NearbyPlaces() {
  const { t } = useT();
  return (
    <section className="container-luxe section-y">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <div className="eyebrow">{t("What is nearby")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("The park, school and medical centre around Vinex Park.")}</h2>
          <figure className="mt-10">
            <svg viewBox="0 0 600 420" role="img" aria-label={t("Simplified sketch of the places around Vinex Park")} className="w-full h-auto rounded-md border border-foreground/10 bg-background">
              <rect width="600" height="420" fill="transparent" />
              {/* Main road */}
              <rect x="236" y="0" width="16" height="420" fill="#e7e3d6" />
              <line x1="244" y1="0" x2="244" y2="420" stroke="#c9c2ae" strokeWidth="1.5" strokeDasharray="10 8" />
              {/* Places */}
              <rect x="60" y="150" width="150" height="120" rx="6" fill={places[2].color} opacity="0.9" />
              <text x="135" y="215" textAnchor="middle" fontSize="15" fill="#1f2d24" fontWeight="600">{t("Medical centre")}</text>
              <rect x="290" y="60" width="270" height="190" rx="6" fill="#1f3a2e" />
              <text x="425" y="150" textAnchor="middle" fontSize="22" fill="#f6f1e4" fontFamily="serif">Vinex Park</text>
              <rect x="290" y="262" width="270" height="66" rx="6" fill={places[0].color} />
              <text x="425" y="301" textAnchor="middle" fontSize="16" fill="#1f2d24" fontWeight="600">{t("City park")}</text>
              <rect x="290" y="340" width="270" height="60" rx="6" fill={places[1].color} />
              <text x="425" y="376" textAnchor="middle" fontSize="16" fill="#1f2d24" fontWeight="600">{t("School 1–9")}</text>
            </svg>
            <figcaption className="mt-3 text-xs text-foreground/55">{t("Simplified sketch, not to scale.")}</figcaption>
          </figure>
        </div>
        <ul className="lg:col-span-5 lg:mt-24 border-t border-foreground/15">
          {places.map((p) => (
            <li key={p.key} className="flex gap-4 py-6 border-b border-foreground/15">
              <span className="mt-1.5 size-3 shrink-0 rounded-full" style={{ background: p.color }} aria-hidden />
              <div>
                <h3 className="font-display text-2xl">{t(p.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t(p.body)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
