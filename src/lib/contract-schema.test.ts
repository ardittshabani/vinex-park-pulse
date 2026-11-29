import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { ageOn, contractSchema } from "./contract-schema";

const valid = {
  id: "0f8fad5b-d9cb-469f-a165-70867728950e",
  fullName: "Test Buyer",
  parentName: "",
  dateOfBirth: "1990-05-14",
  citizenship: "Kosovo",
  personalNumber: "1234567890",
  documentType: "id_card",
  documentNumber: "p00123456",
  address: "Rr. Test 1",
  city: "Viti",
  country: "Kosovo",
  phone: "+383 44 000 000",
  email: "Buyer@Example.com",
  unit: "block-1-tipi-1",
  notes: "",
  consent: true,
  language: "sq",
  website: "",
};

describe("contract details validation", () => {
  it("accepts complete buyer details and normalises email and document number", () => {
    const out = contractSchema.parse(valid);
    assert.equal(out.email, "buyer@example.com");
    assert.equal(out.documentNumber, "P00123456");
  });
  it("accepts a passport holder without a Kosovo personal number", () => {
    const out = contractSchema.parse({
      ...valid,
      documentType: "passport",
      personalNumber: "",
      citizenship: "Germany",
    });
    assert.equal(out.personalNumber, "");
  });
  it("requires consent", () => {
    assert.equal(contractSchema.safeParse({ ...valid, consent: false }).success, false);
    const { consent: _c, ...noConsent } = valid;
    assert.equal(contractSchema.safeParse(noConsent).success, false);
  });
  it("rejects buyers under 18", () => {
    const year = new Date().getUTCFullYear() - 10;
    assert.equal(
      contractSchema.safeParse({ ...valid, dateOfBirth: `${year}-01-01` }).success,
      false,
    );
  });
  it("rejects impossible dates", () => {
    assert.equal(contractSchema.safeParse({ ...valid, dateOfBirth: "1990-02-30" }).success, false);
    assert.equal(contractSchema.safeParse({ ...valid, dateOfBirth: "14/05/1990" }).success, false);
  });
  it("rejects unknown document types and malformed numbers", () => {
    assert.equal(
      contractSchema.safeParse({ ...valid, documentType: "driving_licence" }).success,
      false,
    );
    assert.equal(contractSchema.safeParse({ ...valid, documentNumber: "12" }).success, false);
    assert.equal(contractSchema.safeParse({ ...valid, personalNumber: "12ab" }).success, false);
  });
  it("rejects spam trap submissions", () => {
    assert.equal(contractSchema.safeParse({ ...valid, website: "spam" }).success, false);
  });
  it("computes age on a given day", () => {
    assert.equal(ageOn("2000-06-15", new Date("2018-06-14T12:00:00Z")), 17);
    assert.equal(ageOn("2000-06-15", new Date("2018-06-15T12:00:00Z")), 18);
  });
});
