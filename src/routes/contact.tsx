import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Leasing — Vinex Park" },
      { name: "description", content: "Reach our sales, leasing and general inquiries teams at Vinex Park." },
      { property: "og:title", content: "Contact Vinex Park" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

type FormKind = "general" | "leasing";

function ContactForm({ kind }: { kind: FormKind }) {
  const { t } = useT();
  const schema = z.object({
    name: z.string().trim().min(1, t("Name is required")).max(80),
    email: z.string().trim().email(t("Enter a valid email")).max(120),
    phone: z.string().trim().max(40).optional().or(z.literal("")),
    message: z.string().trim().min(10, t("Tell us a little more")).max(1000),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const result = schema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone") ?? "",
      message: form.get("message"),
    });
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-foreground/15 p-10 text-center">
        <div className="eyebrow">{t("Thank you")}</div>
        <h3 className="mt-4 text-3xl">{t("We'll be in touch shortly.")}</h3>
        <p className="mt-3 text-foreground/70">{t("A member of our team will respond within one business day.")}</p>
      </div>
    );
  }

  const inputCls = "w-full bg-transparent border-b border-foreground/20 px-0 py-3 focus:outline-none focus:border-foreground transition-colors";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label className="block text-[10px] uppercase tracking-[0.22em] text-foreground/55 mb-1">{t("Full name")}</label>
        <input name="name" maxLength={80} className={inputCls} />
        {errors.name && <p className="text-destructive text-xs mt-1.5">{errors.name}</p>}
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.22em] text-foreground/55 mb-1">{t("Email")}</label>
          <input name="email" type="email" maxLength={120} className={inputCls} />
          {errors.email && <p className="text-destructive text-xs mt-1.5">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-[0.22em] text-foreground/55 mb-1">{t("Phone (optional)")}</label>
          <input name="phone" maxLength={40} className={inputCls} />
        </div>
      </div>
      <div>
        <label className="block text-[10px] uppercase tracking-[0.22em] text-foreground/55 mb-1">
          {kind === "leasing" ? t("Tell us about your brand & space needs") : t("Your message")}
        </label>
        <textarea name="message" rows={4} maxLength={1000} className={`${inputCls} resize-none`} />
        {errors.message && <p className="text-destructive text-xs mt-1.5">{errors.message}</p>}
      </div>
      <button type="submit" className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-warm transition-colors">
        {t("Send inquiry")} <ArrowRight className="size-3.5" />
      </button>
    </form>
  );
}

function ContactPage() {
  const { t } = useT();
  const [tab, setTab] = useState<FormKind>("general");
  return (
    <>
      <PageHero
        eyebrow={t("Contact")}
        title={t("Let's talk.")}
        subtitle={t("Whether you're looking to lease a space, reserve a residence, or simply learn more — we'd love to hear from you.")}
      />

      <section className="container-luxe section-y grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t("Details")}</div>
          <h2 className="mt-4 text-3xl md:text-4xl text-balance">{t("Vinex Park Sales Pavilion")}</h2>
          <div className="mt-8 border-t border-foreground/15">
            <div className="spec-row"><span className="text-foreground/65">{t("Address")}</span><span className="text-right max-w-[60%]">{t("Vinex Park, M2 Highway, Shtime, Kosovo")}</span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Sales")}</span><span className="mono-stat">+383 44 000 000</span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Leasing")}</span><span className="mono-stat">+383 44 111 111</span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Email")}</span><span>hello@vinexpark.com</span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Leasing email")}</span><span>leasing@vinexpark.com</span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Hours")}</span><span className="text-right">{t("Mon – Sat · 09:00 – 19:00")}</span></div>
            <div className="spec-row"><span className="text-foreground/65">{t("Sunday")}</span><span className="text-right">{t("Sunday · by appointment")}</span></div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex gap-2 mb-8">
            <button onClick={() => setTab("general")} className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${tab === "general" ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"}`}>{t("General inquiry")}</button>
            <button onClick={() => setTab("leasing")} className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all ${tab === "leasing" ? "bg-foreground text-background border-foreground" : "border-foreground/20 hover:border-foreground/60"}`}>{t("Leasing & investment")}</button>
          </div>
          <ContactForm kind={tab} key={tab} />
        </div>
      </section>
    </>
  );
}
