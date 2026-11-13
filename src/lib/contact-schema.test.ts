/// <reference types="bun" />
import { describe, it, expect } from "bun:test";
import { contactSchema } from "./contact-schema";

const valid = { id: "b6daff23-cfef-460a-ac2d-2227b3b3cd22", kind: "general", name: "Test buyer", email: "buyer@example.com", phone: "", message: "I would like to ask about an apartment.", language: "en", website: "" };
describe("contact inquiry validation", () => {
  it("accepts home inquiries", () => { expect(contactSchema.parse(valid).kind).toBe("general"); });
  it("accepts Albanian leasing inquiries", () => { const input = contactSchema.parse({ ...valid, kind: "leasing", language: "sq" }); expect(input.kind).toBe("leasing"); expect(input.language).toBe("sq"); });
  it("rejects invalid email addresses", () => { expect(contactSchema.safeParse({ ...valid, email: "invalid" }).success).toBe(false); });
  it("rejects blank names", () => { expect(contactSchema.safeParse({ ...valid, name: "   " }).success).toBe(false); });
  it("rejects spam trap submissions", () => { expect(contactSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false); });
});