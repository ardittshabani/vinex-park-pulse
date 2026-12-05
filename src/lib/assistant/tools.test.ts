import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { runTool } from "./tools";

const find = (args: object) => JSON.parse(runTool("find_units", JSON.stringify(args)));

describe("assistant tools", () => {
  it("lists all 17 apartment types and 2 penthouses by default", () => {
    const r = find({});
    assert.equal(r.count, 19);
    assert.equal(r.units.filter((u: { kind: string }) => u.kind === "penthouse").length, 2);
  });
  it("filters by bedrooms and never matches penthouses on bedrooms", () => {
    const r = find({ bedrooms: 1 });
    assert.equal(r.count, 2);
    assert.equal(r.units[0].area_m2, 61.51);
    assert.equal(r.units[0].page, "/residences/block-1-tipi-5");
    assert.equal(r.units[0].price_request, "/contact?unit=block-1-tipi-5");
  });
  it("returns only penthouses, both in Block 1 on floor 10 with a pool", () => {
    const r = find({ penthouses: "only" });
    assert.equal(r.count, 2);
    for (const u of r.units) {
      assert.equal(u.block, "Block 1");
      assert.equal(u.floors, "10");
      assert.equal(u.pool, true);
      assert.equal(u.bedrooms, null);
    }
  });
  it("filters by block, type number and area range", () => {
    assert.equal(find({ block: "Block 2" }).count, 3);
    assert.equal(find({ block: "Block 1", type_number: 2, penthouses: "exclude" }).units[0].area_m2, 137.1);
    assert.equal(find({ block: "Block 3" }).count, 7);
    assert.equal(find({ block: "Block 3", type_number: 5 }).units[0].area_m2, 63.7);
    assert.equal(find({ min_area: 120, max_area: 140, penthouses: "exclude" }).count, 9);
  });
  it("rejects invalid or unknown input without throwing", () => {
    assert.deepEqual(JSON.parse(runTool("find_units", "{not json")), { error: "invalid_arguments" });
    assert.deepEqual(JSON.parse(runTool("find_units", JSON.stringify({ bedrooms: 9 }))), { error: "invalid_arguments" });
    assert.deepEqual(JSON.parse(runTool("find_units", JSON.stringify({ price: 1 }))), { error: "invalid_arguments" });
    assert.deepEqual(JSON.parse(runTool("delete_everything", "{}")), { error: "unknown_tool" });
  });
  it("labels blocks in Albanian for Albanian chats and still filters by block", () => {
    const r = JSON.parse(runTool("find_units", JSON.stringify({ block: "Block 2" }), { lang: "sq" }));
    assert.equal(r.count, 3);
    assert.equal(r.units[0].block, "Blloku 2");
    const p = JSON.parse(runTool("find_units", JSON.stringify({ penthouses: "only" }), { lang: "sq" }));
    assert.equal(p.units[0].block, "Blloku 1");
  });
  it("includes each unit's slug for building cards and links", () => {
    const r = find({ bedrooms: 1 });
    assert.equal(r.units[0].slug, "block-1-tipi-5");
  });
  it("returns the published contact details", () => {
    const c = JSON.parse(runTool("contact_info", ""));
    assert.equal(c.manager.phone, "+383 44 874 177");
    assert.equal(c.email, "vinexshpk@gmail.com");
  });
});
