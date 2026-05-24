import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";
import { SectionHero } from "@/components/SectionHero";
import aboutImg from "@/assets/about-architecture.jpg";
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
      <div className="bg-card border border-border p-10 text-center">
        <div className="eyebrow text-gold">{t("Thank you")}</div>
        <h3 className="mt-4 font-display text-3xl">{t("We'll be in touch shortly.")}</h3>
        <p className="mt-3 text-foreground/70">{t("A member of our team will respond within one business day.")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-card border border-border p-8 md:p-10 space-y-5">
      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-foreground/60 mb-2">{t("Full name")}</label>
        <input name="name" maxLength={80} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-gold transition" />
        {errors.name && <p className="text-destructive text-xs mt-2">{errors.name}</p>}
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-foreground/60 mb-2">{t("Email")}</label>
          <input name="email" type="email" maxLength={120} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-gold transition" />
          {errors.email && <p className="text-destructive text-xs mt-2">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-foreground/60 mb-2">{t("Phone (optional)")}</label>
          <input name="phone" maxLength={40} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-gold transition" />
        </div>
      </div>
      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-foreground/60 mb-2">
          {kind === "leasing" ? t("Tell us about your brand & space needs") : t("Your message")}
        </label>
        <textarea name="message" rows={5} maxLength={1000} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-gold transition resize-none" />
        {errors.message && <p className="text-destructive text-xs mt-2">{errors.message}</p>}
      </div>
      <button type="submit" className="inline-flex items-center gap-2 bg-charcoal text-cream px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-charcoal transition-all">
        {t("Send inquiry")} <ArrowRight className="size-4" />
      </button>
    </form>
  );
}

function ContactPage() {
  const { t } = useT();
  const [tab, setTab] = useState<FormKind>("general");
  return (
    <>
      <SectionHero
        eyebrow={t("Contact")}
        title={t("Let's talk.")}
        subtitle={t("Whether you're looking to lease a space, reserve a residence, or simply learn more — we'd love to hear from you.")}
        image={aboutImg}
      />

      <section className="container-luxe py-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-10">
          <div>
            <div className="eyebrow">{t("Visit")}</div>
            <div className="mt-4 flex gap-4">
              <MapPin className="size-5 text-gold mt-0.5" />
              <div>
                <div className="font-display text-xl">{t("Vinex Park Sales Pavilion")}</div>
                <p className="text-foreground/70 mt-1">Magjistralja Prishtinë–Mitrovicë<br />{t("Vinex Park, Prishtina, Kosovo")}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="eyebrow">{t("Call")}</div>
            <div className="mt-4 flex gap-4">
              <Phone className="size-5 text-gold mt-0.5" />
              <div>
                <div>+383 44 000 000 <span className="text-foreground/60 text-sm">· {t("Sales")}</span></div>
                <div>+383 44 111 111 <span className="text-foreground/60 text-sm">· {t("Leasing")}</span></div>
              </div>
            </div>
          </div>
          <div>
            <div className="eyebrow">{t("Email")}</div>
            <div className="mt-4 flex gap-4">
              <Mail className="size-5 text-gold mt-0.5" />
              <div>
                <div>hello@vinexpark.com</div>
                <div className="text-foreground/70">leasing@vinexpark.com</div>
              </div>
            </div>
          </div>
          <div>
            <div className="eyebrow">{t("Hours")}</div>
            <div className="mt-4 flex gap-4">
              <Clock className="size-5 text-gold mt-0.5" />
              <div>
                <div>{t("Mon – Sat · 09:00 – 19:00")}</div>
                <div className="text-foreground/70">{t("Sunday · by appointment")}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex gap-2 mb-6">
            <button onClick={() => setTab("general")} className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-all ${tab === "general" ? "bg-charcoal text-cream border-charcoal" : "border-border hover:border-gold hover:text-gold"}`}>{t("General inquiry")}</button>
            <button onClick={() => setTab("leasing")} className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-all ${tab === "leasing" ? "bg-charcoal text-cream border-charcoal" : "border-border hover:border-gold hover:text-gold"}`}>{t("Leasing & investment")}</button>
          </div>
          <ContactForm kind={tab} key={tab} />
        </div>
      </section>
    </>
  );
}
