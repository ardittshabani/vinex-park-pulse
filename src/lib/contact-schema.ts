import { z } from "zod";
import { units } from "@/data/project";

export const contactSchema = z.object({
  id: z.string().uuid(),
  kind: z.enum(["general", "leasing"]),
  name: z.string().trim().min(1, "Name is required").max(80),
  email: z.union([z.string().trim().email("Enter a valid email").max(120), z.literal("")]).transform(value => value.toLowerCase()),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(40).regex(/^[+\d\s().-]+$/, "Enter a valid phone number"),
  interest: z.enum(["apartment", "commercial", "other"]),
  unit_id: z.string().refine(id => !id || units.some(u => u.id === id), "Choose a valid unit").default(""),
  preferred_contact: z.enum(["phone", "whatsapp", "email"]),
  consent: z.boolean().refine(value => value, "Consent is required"),
  business_type: z.string().trim().max(120).default(""),
  space_size: z.string().trim().max(120).default(""),
  message: z.string().trim().min(10, "Tell us a little more").max(1000),
  language: z.enum(["en", "sq"]),
  website: z.string().max(0, "Unable to send inquiry").default(""),
}).superRefine((data, ctx) => {
  if (data.preferred_contact === "email" && !data.email) ctx.addIssue({ code: "custom", path: ["email"], message: "Email is required for email contact" });
});