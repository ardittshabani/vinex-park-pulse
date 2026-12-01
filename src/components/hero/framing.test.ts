import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { COVER, frame, isStage, STAGE } from "./framing";

const FACADE = 1088 / 1440;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;

describe("hero framing", () => {
  it("uses the stage composition on screens at least as wide as tall", () => {
    assert.equal(isStage(1440, 900), true);
    assert.equal(isStage(900, 900), true);
    assert.equal(isStage(390, 844), false);
  });

  it("stage: the image is STAGE.height of the hero tall and centred at STAGE.x", () => {
    const w = 1440,
      h = 828;
    const f = frame(FACADE, w, h, true);
    // Image top/bottom in screen space: tan ±1 over a view half-height of tanY.
    assert.ok(near(1 / f.tanY, STAGE.height));
    // Image centre in normalised screen x: shiftX / (tanY * aspect) maps -1..1 to 0..1.
    const centre = (f.shiftX / (f.tanY * (w / h)) + 1) / 2;
    assert.ok(near(centre, STAGE.x));
  });

  it("cover: matches the poster's object-position and zoom", () => {
    const w = 390,
      h = 780;
    const f = frame(FACADE, w, h, false);
    assert.ok(near(f.tanY, 1 / COVER.zoom)); // full height visible, then zoomed
    assert.ok(near(f.shiftX, 0)); // centred horizontally
    assert.ok(f.lift >= 0);
  });

  it("cover: the opening shot never looks past the top of the image", () => {
    for (const [w, h] of [
      [390, 844],
      [768, 1024],
      [600, 700],
    ]) {
      const f = frame(FACADE, w, h, false);
      // top of the visible window at the start, in image tangent units (image top is +1)
      const top = f.shiftY * -1 + f.lift + f.tanY;
      assert.ok(top <= 1 + 0.031, `${w}x${h}: ${top}`);
    }
  });
});
