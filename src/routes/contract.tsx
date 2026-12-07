import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, IdCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { CONTRACT_FIELDS, contractSchema } from "@/lib/contract-schema";
import { submitContractDetails } from "@/lib/contract.functions";
import { useT } from "@/lib/i18n";
import { getUnit, units } from "@/lib/units";
import { getPenthouse, penthouses } from "@/lib/penthouses";

/**
 * Unlisted page the sales team sends to buyers who are ready to sign.
 * Not in the navigation or sitemap, and asks search engines not to index it.
 */
export const Route = createFileRoute("/contract")({
  validateSearch: (s: Record<string, unknown>): { unit?: string } =>
    typeof s.unit === "string" && (getUnit(s.unit) || getPenthouse(s.unit)) ? { unit: s.unit } : {},
  head: () => ({
    meta: [
      { title: "Contract details — Vinex Park" },
      {
        name: "description",
        content: "Send the details Vinex sh.p.k. needs to prepare your sale contract.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ContractPage,
});

type Errors = Partial<Record<(typeof CONTRACT_FIELDS)[number], string>>;

const inputCls =
  "w-full bg-card/70 border border-foreground/20 rounded-sm px-3.5 py-3 focus:outline-none focus:border-foreground focus:ring-2 focus:ring-foreground/10 transition-colors aria-[invalid=true]:border-destructive";
const labelCls = "block text-[11px] uppercase tracking-[0.18em] text-foreground/75 mb-1.5";

function Field({
  name,
  label,
  hint,
  error,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`contract-${name}`} className={labelCls}>
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`contract-${name}-hint`} className="mt-1.5 text-xs text-foreground/60">
          {hint}
        </p>
      )}
      {error && (
        <p id={`contract-${name}-error`} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** aria props for an input with an optional hint and error. */
function describe(name: string, error?: string, hasHint = false) {
  return {
    id: `contract-${name}`,
    name,
    "aria-invalid": !!error,
    "aria-describedby": error
      ? `contract-${name}-error`
      : hasHint
        ? `contract-${name}-hint`
        : undefined,
  };
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-foreground/15 pt-6">
      <legend className="eyebrow pr-3">{title}</legend>
      <div className="mt-5 grid gap-6 md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function ContractForm({ defaultUnit }: { defaultUnit?: string }) {
  const { t, lang } = useT();
  const submit = useServerFn(submitContractDetails);
  const submissionId = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = new FormData(e.currentTarget);
    submissionId.current ??= crypto.randomUUID();
    const text = (k: string) => (form.get(k) as string | null) ?? "";
    const result = contractSchema.safeParse({
      id: submissionId.current,
      fullName: text("fullName"),
      parentName: text("parentName"),
      dateOfBirth: text("dateOfBirth"),
      citizenship: text("citizenship"),
      personalNumber: text("personalNumber"),
      documentType: form.get("documentType") ?? undefined,
      documentNumber: text("documentNumber"),
      address: text("address"),
      city: text("city"),
      country: text("country"),
      phone: text("phone"),
      email: text("email"),
      unit: text("unit"),
      notes: text("notes"),
      consent: form.get("consent") === "on",
      language: lang,
      website: text("website"),
    });
    if (!result.success) {
      const errs: Errors = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]) as keyof Errors;
        errs[key] ??= t(issue.message);
      }
      setErrors(errs);
      const first = CONTRACT_FIELDS.find((f) => errs[f]);
      if (first) {
        const target =
          first === "documentType" ? "contract-documentType-id_card" : `contract-${first}`;
        document.getElementById(target)?.focus();
      }
      return;
    }
    setErrors({});
    setFailure("");
    setSending(true);
    try {
      const response = await submit({ data: result.data });
      if (response.success) {
        setSent(true);
        // Do not keep personal details in the page once they are saved.
        formRef.current?.reset();
        window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      } else {
        setFailure(
          t(
            response.reason === "rate_limited"
              ? "Too many submissions. Please try again later or call our team."
              : "Your details could not be sent. Please try again or call +383 44 874 177.",
          ),
        );
      }
    } catch {
      setFailure(t("Your details could not be sent. Please try again or call +383 44 874 177."));
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="border border-foreground/15 p-6 sm:p-10 text-center">
        <CheckCircle2 className="mx-auto mb-5 size-8 text-primary" />
        <div className="eyebrow">{t("Thank you")}</div>
        <h2 className="mt-4 text-3xl">{t("Your details have been received.")}</h2>
        <p className="mt-3 text-foreground/70">
          {t(
            "Our team will contact you to arrange the contract signing. Please bring the ID card or passport you entered.",
          )}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={sending} className="space-y-10">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contract-website">Website</label>
        <input id="contract-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset disabled={sending} className="space-y-10">
        <Group title={t("Buyer")}>
          <Field name="fullName" label={t("Full name (as on your ID)")} error={errors.fullName}>
            <input
              {...describe("fullName", errors.fullName)}
              autoComplete="name"
              required
              maxLength={80}
              className={inputCls}
            />
          </Field>
          <Field
            name="parentName"
            label={t("Parent's name (optional)")}
            hint={t("If it appears on your ID or contract.")}
            error={errors.parentName}
          >
            <input
              {...describe("parentName", errors.parentName, true)}
              autoComplete="off"
              maxLength={80}
              className={inputCls}
            />
          </Field>
          <Field name="dateOfBirth" label={t("Date of birth")} error={errors.dateOfBirth}>
            <input
              {...describe("dateOfBirth", errors.dateOfBirth)}
              type="date"
              autoComplete="bday"
              required
              className={inputCls}
            />
          </Field>
          <Field name="citizenship" label={t("Citizenship")} error={errors.citizenship}>
            <input
              {...describe("citizenship", errors.citizenship)}
              autoComplete="off"
              required
              maxLength={60}
              className={inputCls}
            />
          </Field>
        </Group>

        <Group title={t("Identity document")}>
          <div className="md:col-span-2">
            <div className={labelCls} id="contract-documentType-label">
              {t("Document type")}
            </div>
            <div
              role="radiogroup"
              aria-labelledby="contract-documentType-label"
              aria-describedby={errors.documentType ? "contract-documentType-error" : undefined}
              className="flex flex-wrap gap-3"
            >
              {(["id_card", "passport"] as const).map((type) => (
                <label
                  key={type}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 border border-foreground/20 px-4 py-2.5 text-sm has-[:checked]:border-foreground has-[:checked]:bg-foreground/5"
                >
                  <input
                    id={`contract-documentType-${type}`}
                    type="radio"
                    name="documentType"
                    value={type}
                    defaultChecked={type === "id_card"}
                    className="accent-foreground"
                  />
                  {t(type === "id_card" ? "ID card" : "Passport")}
                </label>
              ))}
            </div>
            {errors.documentType && (
              <p id="contract-documentType-error" className="mt-1.5 text-xs text-destructive">
                {errors.documentType}
              </p>
            )}
          </div>
          <Field name="documentNumber" label={t("Document number")} error={errors.documentNumber}>
            <input
              {...describe("documentNumber", errors.documentNumber)}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              required
              maxLength={20}
              className={inputCls}
            />
          </Field>
          <Field
            name="personalNumber"
            label={t("Personal number (optional)")}
            hint={t("The 10-digit number on a Kosovo ID card.")}
            error={errors.personalNumber}
          >
            <input
              {...describe("personalNumber", errors.personalNumber, true)}
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              maxLength={20}
              className={inputCls}
            />
          </Field>
          <p className="md:col-span-2 flex gap-3 border border-foreground/15 bg-secondary/50 p-4 text-sm text-foreground/75">
            <IdCard className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              {t(
                "Do not send a photo or scan of your ID here. Bring the document to the signing and our team will check it in person.",
              )}
            </span>
          </p>
        </Group>

        <Group title={t("Address and contact")}>
          <div className="md:col-span-2">
            <Field name="address" label={t("Street address")} error={errors.address}>
              <input
                {...describe("address", errors.address)}
                autoComplete="street-address"
                required
                maxLength={160}
                className={inputCls}
              />
            </Field>
          </div>
          <Field name="city" label={t("City")} error={errors.city}>
            <input
              {...describe("city", errors.city)}
              autoComplete="address-level2"
              required
              maxLength={60}
              className={inputCls}
            />
          </Field>
          <Field name="country" label={t("Country")} error={errors.country}>
            <input
              {...describe("country", errors.country)}
              autoComplete="country-name"
              required
              maxLength={60}
              className={inputCls}
            />
          </Field>
          <Field name="phone" label={t("Phone")} error={errors.phone}>
            <input
              {...describe("phone", errors.phone)}
              type="tel"
              autoComplete="tel"
              required
              maxLength={40}
              className={inputCls}
            />
          </Field>
          <Field name="email" label={t("Email")} error={errors.email}>
            <input
              {...describe("email", errors.email)}
              type="email"
              autoComplete="email"
              required
              maxLength={120}
              className={inputCls}
            />
          </Field>
        </Group>

        <Group title={t("Residence")}>
          <div className="md:col-span-2">
            <Field name="unit" label={t("Apartment or penthouse")} error={errors.unit}>
              <select
                {...describe("unit", errors.unit)}
                defaultValue={defaultUnit ?? ""}
                className={inputCls}
              >
                <option value="">{t("Not decided yet")}</option>
                {units.map((u) => (
                  <option key={u.slug} value={u.slug}>
                    {t(u.block)} · {u.name} ({u.area} m²)
                  </option>
                ))}
                {penthouses.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {t(p.block)} · {t("Penthouse")} · {p.name} ({p.area} m²)
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              name="notes"
              label={t("Notes (optional)")}
              hint={t("For example, a second buyer or the floor you agreed with our team.")}
              error={errors.notes}
            >
              <textarea
                {...describe("notes", errors.notes, true)}
                rows={4}
                maxLength={1000}
                className={`${inputCls} resize-none`}
              />
            </Field>
          </div>
        </Group>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-foreground/80">
            <input
              id="contract-consent"
              name="consent"
              type="checkbox"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "contract-consent-error" : undefined}
              className="mt-1 size-4 shrink-0 accent-foreground"
            />
            <span>
              {t(
                "I confirm these details are correct and agree that Vinex sh.p.k. uses them to prepare my sale contract.",
              )}{" "}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
                {t("Read our privacy notice")}
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <p id="contract-consent-error" className="mt-1.5 text-xs text-destructive">
              {errors.consent}
            </p>
          )}
        </div>
      </fieldset>

      {failure && (
        <p role="alert" className="text-sm text-destructive">
          {failure}
        </p>
      )}
      <Button
        type="submit"
        disabled={sending}
        className="h-12 w-full sm:w-auto px-6 text-xs uppercase tracking-[0.2em]"
      >
        {t(sending ? "Sending…" : "Send details")}{" "}
        {sending ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          <ArrowRight className="size-3.5" />
        )}
      </Button>
    </form>
  );
}

function ContractPage() {
  const { t } = useT();
  const { unit } = Route.useSearch();
  return (
    <>
      <PageHero
        eyebrow={t("Contract details")}
        title={t("Prepare your contract.")}
        subtitle={t(
          "Your sale contract is made with Vinex sh.p.k. Send the details below so our team can prepare it before you sign.",
        )}
      />
      <section className="container-luxe section-y grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="eyebrow">{t("How it works")}</div>
          <ol className="mt-6 space-y-5 border-t border-foreground/15 pt-6 text-sm text-foreground/75">
            {[
              t("Fill in your details as they appear on your ID card or passport."),
              t("Our team prepares the contract and contacts you to agree a signing date."),
              t("Bring your ID card or passport to the signing."),
            ].map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="mono-stat text-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-foreground/70">
            {t("Questions? Call")}{" "}
            <a
              href="tel:+38344874177"
              className="mono-stat underline underline-offset-2 hover:text-foreground"
            >
              +383 44 874 177
            </a>
          </p>
        </aside>
        <div className="lg:col-span-8">
          <ContractForm defaultUnit={unit} />
        </div>
      </section>
    </>
  );
}
