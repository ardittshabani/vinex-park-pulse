import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { contactSchema } from "@/lib/contact-schema";
import { submitContactInquiry } from "@/lib/contact.functions";
import { useT } from "@/lib/i18n";
import type { UiMessage } from "./useAssistantChat";

/**
 * "Leave your details" inside the chat. Uses the same shared schema and server function as the
 * contact page, so submissions are stored privately the same way. The message carries the
 * visitor's recent questions so the team has the chat's context.
 */
export function ChatLeadForm({ messages, onNavigate }: { messages: UiMessage[]; onNavigate?: () => void }) {
  const { t, lang } = useT();
  const submitInquiry = useServerFn(submitContactInquiry);
  const submissionId = useRef<string | null>(null);
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState("");

  if (sent) {
    return (
      <p role="status" className="flex items-start gap-2 border border-foreground/15 bg-card/70 p-3 text-sm">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-stone-warm" aria-hidden />
        {t("Thank you — our team will contact you soon.")}
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full border border-dashed border-foreground/30 px-3 py-2.5 text-left text-sm hover:border-foreground/60"
      >
        {t("Leave your details and our team will contact you.")}
      </button>
    );
  }

  const questions = messages
    .filter((m) => m.role === "user")
    .slice(-3)
    .map((m) => m.content.replace(/\s+/g, " ").slice(0, 250));
  const message = `${t("Request from the website assistant.")} ${t("Questions asked")}: ${questions.join(" | ")}`.slice(0, 1000);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = new FormData(e.currentTarget);
    submissionId.current ??= crypto.randomUUID();
    const result = contactSchema.safeParse({
      id: submissionId.current,
      kind: "general",
      language: lang,
      website: form.get("website") ?? "",
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone") ?? "",
      message,
    });
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) errs[String(issue.path[0])] = t(issue.message);
      setErrors(errs);
      const first = ["name", "email", "phone"].find((f) => errs[f]);
      if (first) document.getElementById(`chat-lead-${first}`)?.focus();
      return;
    }
    setErrors({});
    setFailure("");
    setSending(true);
    try {
      const response = await submitInquiry({ data: result.data });
      if (response.success) setSent(true);
      else
        setFailure(
          t(
            response.reason === "rate_limited"
              ? "Too many inquiries. Please try again later or call our team."
              : "Your inquiry could not be sent. Please try again or call +383 44 874 177.",
          ),
        );
    } catch {
      setFailure(t("Your inquiry could not be sent. Please try again or call +383 44 874 177."));
    } finally {
      setSending(false);
    }
  };

  const input = "w-full bg-background border border-foreground/20 px-3 py-2 text-sm focus:outline-none focus:border-foreground";
  const label = "block text-[11px] uppercase tracking-[0.16em] text-foreground/75 mb-1";
  return (
    <form onSubmit={onSubmit} noValidate aria-busy={sending} className="space-y-3 border border-foreground/15 bg-card/70 p-3">
      <p className="text-sm">{t("Leave your details and our team will contact you.")}</p>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="chat-lead-website">Website</label>
        <input id="chat-lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="chat-lead-name" className={label}>{t("Full name")}</label>
        <input id="chat-lead-name" name="name" autoComplete="name" maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? "chat-lead-name-error" : undefined} className={input} />
        {errors.name && <p id="chat-lead-name-error" className="mt-1 text-xs text-destructive">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="chat-lead-email" className={label}>{t("Email")}</label>
        <input id="chat-lead-email" name="email" type="email" autoComplete="email" maxLength={120} aria-invalid={!!errors.email} aria-describedby={errors.email ? "chat-lead-email-error" : undefined} className={input} />
        {errors.email && <p id="chat-lead-email-error" className="mt-1 text-xs text-destructive">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="chat-lead-phone" className={label}>{t("Phone (optional)")}</label>
        <input id="chat-lead-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={input} />
      </div>
      <p className="text-[11px] leading-relaxed text-foreground/65">
        {t("We use your details only to answer and follow up on this inquiry.")}{" "}
        <Link to="/privacy" onClick={onNavigate} className="underline underline-offset-2 hover:text-foreground">
          {t("Read our privacy notice")}
        </Link>
        . {t("Your recent questions from this chat are included.")}
      </p>
      {failure && <p role="alert" className="text-sm text-destructive">{failure}</p>}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-background hover:bg-stone-warm disabled:opacity-60"
        >
          {sending && <Loader2 className="size-3.5 animate-spin" />} {t(sending ? "Sending…" : "Send details")}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="text-xs text-foreground/70 hover:text-foreground">
          {t("Cancel")}
        </button>
      </div>
    </form>
  );
}
