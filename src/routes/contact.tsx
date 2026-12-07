import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactSchema } from "@/lib/contact-schema";
import { submitContactInquiry } from "@/lib/contact.functions";
import { PageHero } from "@/components/PageHero";
import { AskVinex } from "@/components/AskVinex";
import { useT } from "@/lib/i18n";
import { getUnit } from "@/lib/units";
import { getPenthouse } from "@/lib/penthouses";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  // `topic=viewing` prefills a request for a private viewing.
  // `unit` must be a real unit slug; it prefills the message so the team knows which apartment is meant.
  validateSearch: (s: Record<string, unknown>): { tab?: "leasing"; unit?: string; topic?: "viewing" } => ({
    ...(s.tab === "leasing" ? { tab: "leasing" as const } : {}),
    ...(s.topic === "viewing" ? { topic: "viewing" as const } : {}),
    ...(typeof s.unit === "string" && (getUnit(s.unit) || getPenthouse(s.unit)) ? { unit: s.unit } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Contact & Leasing — Vinex Park" },
      { name: "description", content: "Reach our sales, leasing and general inquiries teams at Vinex Park." },
      { property: "og:title", content: "Contact Vinex Park" },
      { property: "og:description", content: "Contact Vinex Park in Viti for residential, leasing and investment inquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: ContactPage,
});

type FormKind = "general" | "leasing";

function ContactForm({ kind, defaultMessage, hidden }: { kind: FormKind; defaultMessage?: string; hidden?: boolean }) {
  const { t, lang } = useT();
  const submitInquiry = useServerFn(submitContactInquiry);
  const submissionId = useRef<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = new FormData(e.currentTarget);
    submissionId.current ??= crypto.randomUUID();
    const result = contactSchema.safeParse({
      id: submissionId.current,
      kind,
      language: lang,
      website: form.get("website") ?? "",
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone") ?? "",
      message: form.get("message"),
    });
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) errs[String(issue.path[0])] = t(issue.message);
      setErrors(errs);
      const firstInvalid = ["name", "email", "phone", "message"].find((f) => errs[f]);
      if (firstInvalid) document.getElementById(`${kind}-${firstInvalid}`)?.focus();
      return;
    }
    setErrors({});
    setFailure("");
    setSending(true);
    try {
      const response = await submitInquiry({ data: result.data });
      if (response.success) setSent(true);
      else setFailure(t(response.reason === "rate_limited" ? "Too many inquiries. Please try again later or call our team." : "Your inquiry could not be sent. Please try again or call +383 44 874 177."));
    } catch {
      setFailure(t("Your inquiry could not be sent. Please try again or call +383 44 874 177."));
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div role="status" hidden={hidden} className="border border-foreground/15 p-6 sm:p-10 text-center">
        <CheckCircle2 className="mx-auto mb-5 size-8 text-primary" />
        <div className="eyebrow">{t("Thank you")}</div>
        <h3 className="mt-4 text-3xl">{t("Your inquiry has been received.")}</h3>
        <p className="mt-3 text-foreground/70">{t("Our team has your details and message.")}</p>
        <p className="mt-1.5 text-foreground/55 text-sm">{t("A member of our team will respond within one business day.")}</p>
        <Button variant="outline" className="mt-6" onClick={() => { submissionId.current = null; setSent(false); }}>{t("Send another inquiry")}</Button>
      </div>
    );
  }

  const inputCls = "w-full bg-card/70 border border-foreground/20 rounded-sm px-3.5 py-3 focus:outline-none focus:border-foreground focus:ring-2 focus:ring-foreground/10 transition-colors aria-[invalid=true]:border-destructive";

  return (
    <form onSubmit={onSubmit} hidden={hidden} className="space-y-6" noValidate aria-busy={sending}>
      <fieldset disabled={sending} className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Website</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor={`${kind}-name`} className="block text-[13px] uppercase tracking-[0.12em] text-foreground/75 mb-1.5">{t("Full name")}</label>
        <input id={`${kind}-name`} name="name" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${kind}-name-error` : undefined} className={inputCls} />
        {errors.name && <p id={`${kind}-name-error`} role="alert" className="text-destructive text-xs mt-1.5">{errors.name}</p>}
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor={`${kind}-email`} className="block text-[13px] uppercase tracking-[0.12em] text-foreground/75 mb-1.5">{t("Email")}</label>
          <input id={`${kind}-email`} name="email" type="email" autoComplete="email" required maxLength={120} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${kind}-email-error` : undefined} className={inputCls} />
          {errors.email && <p id={`${kind}-email-error`} role="alert" className="text-destructive text-xs mt-1.5">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor={`${kind}-phone`} className="block text-[13px] uppercase tracking-[0.12em] text-foreground/75 mb-1.5">{t("Phone (optional)")}</label>
          <input id={`${kind}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={40} className={inputCls} />
        </div>
      </div>
      <div>
        <label htmlFor={`${kind}-message`} className="block text-[13px] uppercase tracking-[0.12em] text-foreground/75 mb-1.5">
          {kind === "leasing" ? t("Tell us about your brand & space needs") : t("Your message")}
        </label>
        <textarea id={`${kind}-message`} name="message" required rows={4} maxLength={1000} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${kind}-message-error` : undefined} defaultValue={defaultMessage} className={`${inputCls} resize-none`} />
        {errors.message && <p id={`${kind}-message-error`} role="alert" className="text-destructive text-xs mt-1.5">{errors.message}</p>}
      </div>
      </fieldset>
      <p className="text-xs leading-relaxed text-foreground/65">
        {t("We use your details only to answer and follow up on this inquiry.")}{" "}
        <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">{t("Read our privacy notice")}</Link>.
      </p>
      {failure && <p role="alert" className="text-destructive text-sm">{failure}</p>}
      <Button type="submit" disabled={sending} className="h-12 w-full sm:w-auto px-6 text-xs uppercase tracking-[0.2em]">
        {t(sending ? "Sending…" : "Send inquiry")} {sending ? <Loader2 className="size-3.5 animate-spin" /> : <ArrowRight className="size-3.5" />}
      </Button>
    </form>
  );
}

function ContactPage() {
  const { t } = useT();
  const search = Route.useSearch();
  const [tab, setTab] = useState<FormKind>(search.tab === "leasing" ? "leasing" : "general");
  const unit = search.unit ? getUnit(search.unit) : undefined;
  const penthouse = search.unit ? getPenthouse(search.unit) : undefined;
  const unitMessage = unit
    ? `${t("I would like to receive the price and details for")} ${t(unit.block)} · ${unit.name} (${unit.area} m²).`
    : penthouse
      ? `${t("I would like to receive the price and details for")} ${t(penthouse.block)} · ${t("Penthouse")} · ${penthouse.name} (${penthouse.area} m², ${t("Floor")} ${penthouse.floor}).`
      : search.topic === "viewing"
        ? t("I would like to book a private viewing of Vinex Park.")
        : undefined;
  const picked = unit
    ? `${t(unit.block)} · ${unit.name} · ${unit.area} m²`
    : penthouse
      ? `${t(penthouse.block)} · ${t("Penthouse")} ${penthouse.name} · ${penthouse.area} m²`
      : null;
  return (
    <>
      <PageHero
        eyebrow={t("Contact")}
        title={t("Let's talk.")}
        subtitle={t("Whether you're looking to lease a space, reserve a residence, or simply learn more — we'd love to hear from you.")}
      />

      <section className="container-luxe section-y grid lg:grid-cols-12 gap-12">
        {/* On phones the form comes first; the office details follow it. */}
        <div className="order-2 lg:order-none lg:col-span-5">
          <div className="eyebrow">{t("Details")}</div>
          <h2 className="mt-4 text-3xl md:text-4xl text-balance">{t("Vinex Park Sales Office")}</h2>
          <div className="mt-8 border-t border-foreground/15">
            <div className="spec-row"><span className="text-foreground/65">{t("Address")}</span><span className="text-right max-w-[60%]">Rr. Preshevës, 61000 Viti, Kosovë</span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Manager")}</span><span className="mono-stat"><a href="tel:+38344874177" className="hover:text-stone-warm">+383 44 874 177</a> · <a href="https://wa.me/38344874177" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">WhatsApp</a></span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Architect")}</span><a href="tel:+38344638508" className="mono-stat hover:text-stone-warm">+383 44 638 508</a></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Construction engineer")}</span><a href="tel:+38345270856" className="mono-stat hover:text-stone-warm">+383 45 270 856</a></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Email")}</span><a href="mailto:vinexshpk@gmail.com" className="underline underline-offset-4 decoration-foreground/30 hover:text-stone-warm">vinexshpk@gmail.com</a></div>
          </div>
        </div>

        <div className="order-1 lg:order-none lg:col-span-7">
          {picked && (
            <p className="mb-6 inline-flex flex-wrap items-center gap-x-2 border border-foreground/20 bg-card/70 px-3.5 py-2.5 text-sm">
              <span className="text-foreground/75">{t("Apartment")}:</span> <span className="font-medium">{picked}</span>
            </p>
          )}
          <div className="flex flex-wrap gap-2 mb-8">
            <Button aria-pressed={tab === "general"} variant={tab === "general" ? "default" : "outline"} onClick={() => setTab("general")} className="h-11 text-xs uppercase tracking-[0.08em]">{t("General inquiry")}</Button>
            <Button aria-pressed={tab === "leasing"} variant={tab === "leasing" ? "default" : "outline"} onClick={() => setTab("leasing")} className="h-11 text-xs uppercase tracking-[0.08em]">{t("Leasing & investment")}</Button>
          </div>
          {/* Both forms stay mounted so switching tabs keeps what was typed. */}
          <ContactForm kind="general" hidden={tab !== "general"} defaultMessage={unitMessage} />
          <ContactForm kind="leasing" hidden={tab !== "leasing"} />
        </div>
      </section>
      <AskVinex />
    </>
  );
}
