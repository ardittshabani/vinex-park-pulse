import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { contactSchema } from "./contact-schema";

const valid = { id: "b6daff23-cfef-460a-ac2d-2227b3b3cd22", kind: "general", name: "Test buyer", email: "buyer@example.com", phone: "+383 44 123 456", interest: "apartment", preferred_contact: "phone", consent: true, message: "I would like to ask about an apartment.", language: "en", website: "" };
describe("contact inquiry validation", () => {
  it("accepts home inquiries", () => { assert.equal(contactSchema.parse(valid).kind, "general"); });
  it("accepts Albanian leasing inquiries", () => { const input = contactSchema.parse({ ...valid, kind: "leasing", language: "sq" }); assert.equal(input.kind, "leasing"); assert.equal(input.language, "sq"); });
  it("rejects invalid email addresses", () => { assert.equal(contactSchema.safeParse({ ...valid, email: "invalid" }).success, false); });
  it("rejects blank names", () => { assert.equal(contactSchema.safeParse({ ...valid, name: "   " }).success, false); });
  it("rejects spam trap submissions", () => { assert.equal(contactSchema.safeParse({ ...valid, website: "spam" }).success, false); });
  it("requires a phone", () => { assert.equal(contactSchema.safeParse({ ...valid, phone: "" }).success, false); });
  it("allows omitted email for phone contact", () => { assert.equal(contactSchema.safeParse({ ...valid, email: "" }).success, true); });
  it("requires email for email contact", () => { assert.equal(contactSchema.safeParse({ ...valid, email: "", preferred_contact: "email" }).success, false); });
  it("requires consent", () => { assert.equal(contactSchema.safeParse({ ...valid, consent: false }).success, false); });
  it("rejects unknown units", () => { assert.equal(contactSchema.safeParse({ ...valid, unit_id: "not-a-unit" }).success, false); });
});