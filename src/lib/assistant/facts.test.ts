import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { buildInstructions, describePage } from "./facts";

describe("assistant page context", () => {
  it("describes a unit page from the site's data", () => {
    const line = describePage("/residences/block-1-tipi-2");
    assert.match(line, /Block 1 Tipi 2/);
    assert.match(line, /137\.10 m²/);
    assert.match(line, /"This apartment" means this unit/);
  });
  it("describes a penthouse page", () => {
    assert.match(describePage("/residences/penthouse-tipi-7"), /Penthouse Tipi 7 \(287\.10 m², floor 10, with a pool/);
  });
  it("names known pages and ignores unknown ones", () => {
    assert.equal(describePage("/mall"), "The visitor is on the shopping centre (Qendra Tregtare) page.");
    assert.equal(describePage("/residences/not-a-unit"), "");
    assert.equal(describePage("/something-else"), "");
    assert.equal(describePage(undefined), "");
  });
  it("puts the page line and the language rule into the instructions", () => {
    const sq = buildInstructions("sq", "/residences/block-2-tipi-1");
    assert.match(sq, /Reply in Albanian/);
    assert.match(sq, /Blloku 1/);
    assert.match(sq, /Block 2 Tipi 1/);
    assert.doesNotMatch(buildInstructions("en"), /The visitor is/);
  });
});
