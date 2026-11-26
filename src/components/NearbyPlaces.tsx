import { useT } from "@/lib/i18n";

/** Places around the project. Text only; no distances, as none have been verified. */
const places = [
  { key: "park", title: "City park", body: "Next to the project, on its southern side." },
  { key: "school", title: "School 1–9", body: "Primary and lower secondary school, next to the park." },
  { key: "medical", title: "Family medical centre", body: "Nearby, on the western side of the project." },
] as const;

export function NearbyPlaces() {
  const { t } = useT();
  return (
    <section className="container-luxe section-y">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t("What is nearby")}</div>
          <h2 className="mt-4 text-4xl md:text-5xl text-balance">{t("The park, school and medical centre around Vinex Park.")}</h2>
        </div>
        <ul className="lg:col-span-7 border-t border-foreground/15">
          {places.map((p) => (
            <li key={p.key} className="py-6 border-b border-foreground/15">
              <h3 className="font-display text-2xl">{t(p.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t(p.body)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
