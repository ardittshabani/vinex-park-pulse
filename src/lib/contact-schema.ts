import { z } from "zod";

export const contactSchema = z.object({
  id: z.string().uuid(),
  kind: z.enum(["general", "leasing"]),
  name: z.string().trim().min(1, "Name is required").max(80),
  email: z.string().trim().email("Enter a valid email").max(120).transform((value) => value.toLowerCase()),
  phone: z.string().trim().max(40).default(""),
  message: z.string().trim().min(10, "Tell us a little more").max(1000),
  language: z.enum(["en", "sq"]),
  website: z.string().max(0, "Unable to send inquiry").default(""),
});