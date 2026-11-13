import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { contactSchema } from "./contact-schema";

const valid = { id: "b6daff23-cfef-460a-ac2d-2227b3b3cd22", kind: "general", name: "Test buyer", email: "buyer@example.com", phone: "", message: "I would like to ask about an apartment.", language: "en", website: "" };
describe("contact inquiry validation", () => {
  it("accepts home inquiries", () => { assert.equal(contactSchema.parse(valid).kind, "general"); });
  it("accepts Albanian leasing inquiries", () => { const input = contactSchema.parse({ ...valid, kind: "leasing", language: "sq" }); assert.equal(input.kind, "leasing"); assert.equal(input.language, "sq"); });
  it("rejects invalid email addresses", () => { assert.equal(contactSchema.safeParse({ ...valid, email: "invalid" }).success, false); });
  it("rejects blank names", () => { assert.equal(contactSchema.safeParse({ ...valid, name: "   " }).success, false); });
  it("rejects spam trap submissions", () => { assert.equal(contactSchema.safeParse({ ...valid, website: "spam" }).success, false); });
});