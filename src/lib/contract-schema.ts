import { z } from "zod";

/**
 * Buyer details for preparing a sale contract with Vinex sh.p.k.
 * Shared by the form (client) and the server function; holds no secrets.
 * ID scans are not collected: the identity document is checked in person at signing.
 */

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Full years between a YYYY-MM-DD birth date and `today` (UTC). */
export function ageOn(dateOfBirth: string, today: Date = new Date()): number {
  const [y, m, d] = dateOfBirth.split("-").map(Number);
  let age = today.getUTCFullYear() - y;
  const beforeBirthday =
    today.getUTCMonth() + 1 < m || (today.getUTCMonth() + 1 === m && today.getUTCDate() < d);
  if (beforeBirthday) age -= 1;
  return age;
}

const isRealDate = (value: string) => {
  if (!ISO_DATE.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

export const contractSchema = z.object({
  id: z.string().uuid(),
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  parentName: z.string().trim().max(80).default(""),
  dateOfBirth: z
    .string()
    .trim()
    .refine(isRealDate, "Enter your date of birth")
    .refine((v) => !isRealDate(v) || ageOn(v) >= 18, "The buyer must be at least 18 years old")
    .refine((v) => !isRealDate(v) || ageOn(v) <= 120, "Enter your date of birth"),
  citizenship: z.string().trim().min(2, "Enter your citizenship").max(60),
  personalNumber: z
    .string()
    .trim()
    .max(20)
    .regex(/^[0-9]*$/, "Use digits only")
    .default(""),
  documentType: z.enum(["id_card", "passport"], { message: "Choose a document type" }),
  documentNumber: z
    .string()
    .trim()
    .transform((v) => v.toUpperCase())
    .pipe(
      z.string().regex(/^[A-Z0-9]{4,20}$/, "Enter the document number (letters and digits only)"),
    ),
  address: z.string().trim().min(3, "Enter your street address").max(160),
  city: z.string().trim().min(2, "Enter your city").max(60),
  country: z.string().trim().min(2, "Enter your country").max(60),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{6,40}$/, "Enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .max(120)
    .transform((value) => value.toLowerCase()),
  unit: z
    .string()
    .trim()
    .max(60)
    .regex(/^[a-z0-9-]*$/)
    .default(""),
  notes: z.string().trim().max(1000).default(""),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm to continue" }) }),
  language: z.enum(["en", "sq"]),
  website: z.string().max(0, "Unable to send details").default(""),
});

export type ContractInput = z.input<typeof contractSchema>;
export type ContractData = z.output<typeof contractSchema>;

/** Form field order, used to focus the first invalid field. */
export const CONTRACT_FIELDS = [
  "fullName",
  "parentName",
  "dateOfBirth",
  "citizenship",
  "personalNumber",
  "documentType",
  "documentNumber",
  "address",
  "city",
  "country",
  "phone",
  "email",
  "unit",
  "notes",
  "consent",
] as const;
