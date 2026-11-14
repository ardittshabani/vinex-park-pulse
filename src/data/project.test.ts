import { describe,it } from "node:test";
import { strict as assert } from "node:assert";
import { units, filterUnits, toggleComparison, visiblePrice, visibleStatus, featureFlags } from "./project";
describe("catalog rules",()=>{
  it("preserves all ten catalog areas",()=>assert.deepEqual(units.map(u=>u.areaM2),[120.18,137.10,87.77,86.68,61.51,123,121.28,103.69,131.27,99.08]));
  it("documents floors 1–9 for every Block 1 type",()=>units.filter(u=>u.block===1).forEach(u=>assert.deepEqual(u.floors,[1,2,3,4,5,6,7,8,9])));
  it("does not invent Block 2 floors",()=>assert.deepEqual(units.filter(u=>u.block===2).map(u=>u.floors),[null,null,null]));
  it("filters exact bedrooms and area",()=>assert.deepEqual(filterUnits(1,2,[87,90]).map(u=>u.id),["block-1-tipi-3"]));
  it("limits comparison to three",()=>assert.deepEqual(toggleComparison(["a","b","c"],"d"),["a","b","c"]));
  it("hides prices even when populated unless enabled",()=>{const u=units[0]; if(!u) throw Error(); assert.equal(visiblePrice({...u,priceEur:100000}),null);});
  it("hides availability unless enabled",()=>{const u=units[0]; if(!u) throw Error(); assert.equal(visibleStatus({...u,status:"sold"}),null);});
  it("optional features start disabled",()=>assert.deepEqual(Object.values(featureFlags),[false,false,false,false,false]));
});