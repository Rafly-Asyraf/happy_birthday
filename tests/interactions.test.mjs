import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const {
  createBoxState,
  tapBox,
  getMoodStage,
  createComboState,
  updateCombo,
  getLaserEyeOffset,
  isInsideDropZone,
  calcScratchRatio,
  advanceBlowMeter,
} = require("../interactions.js");

test("box state advances 0 -> 1 -> 2 -> 3 and ignores extra taps after opened", () => {
  let state = createBoxState();
  assert.deepEqual(state, { taps: 0, required: 3, opened: false });

  let r1 = tapBox(state);
  assert.equal(r1.taps, 1);
  assert.equal(r1.stage, 1);
  assert.equal(r1.opened, false);
  assert.equal(r1.justOpened, false);

  let r2 = tapBox(r1);
  assert.equal(r2.taps, 2);
  assert.equal(r2.stage, 2);
  assert.equal(r2.opened, false);
  assert.equal(r2.justOpened, false);

  let r3 = tapBox(r2);
  assert.equal(r3.taps, 3);
  assert.equal(r3.stage, 3);
  assert.equal(r3.opened, true);
  assert.equal(r3.justOpened, true);

  let r4 = tapBox(r3);
  assert.equal(r4.taps, 3);
  assert.equal(r4.stage, 3);
  assert.equal(r4.opened, true);
  assert.equal(r4.justOpened, false);
});

test("getMoodStage maps mood bands accurately and clamps out-of-range values", () => {
  assert.equal(getMoodStage(-10).id, "mager");
  assert.equal(getMoodStage(0).id, "mager");
  assert.equal(getMoodStage(29).id, "mager");
  assert.equal(getMoodStage(30).id, "penasaran");
  assert.equal(getMoodStage(64).id, "penasaran");
  assert.equal(getMoodStage(65).id, "hepi");
  assert.equal(getMoodStage(99).id, "hepi");
  assert.equal(getMoodStage(100).id, "pesta");
  assert.equal(getMoodStage(140).id, "pesta");
});

test("updateCombo increments within window, resets after expiry, and flags every 5th hit", () => {
  let c = createComboState();
  c = updateCombo(c, 1000, 1200);
  assert.equal(c.count, 1);
  assert.equal(c.milestone, false);

  c = updateCombo(c, 1500, 1200);
  c = updateCombo(c, 2000, 1200);
  c = updateCombo(c, 2400, 1200);
  c = updateCombo(c, 2900, 1200);
  assert.equal(c.count, 5);
  assert.equal(c.milestone, true);

  // Expired gap resets combo back to 1
  c = updateCombo(c, 5000, 1200);
  assert.equal(c.count, 1);
  assert.equal(c.milestone, false);
});

test("getLaserEyeOffset clamps vector length to maxRadius and handles zero distance", () => {
  const same = getLaserEyeOffset(100, 100, 100, 100, 6);
  assert.equal(same.x, 0);
  assert.equal(same.y, 0);

  const far = getLaserEyeOffset(400, 100, 100, 100, 6);
  assert.ok(Math.abs(far.x - 6) < 1e-6);
  assert.ok(Math.abs(far.y) < 1e-6);
  assert.ok(Math.abs(far.angleDeg) < 1e-6);

  const diag = getLaserEyeOffset(200, 200, 100, 100, 5);
  const mag = Math.hypot(diag.x, diag.y);
  assert.ok(Math.abs(mag - 5) < 1e-6);
});

test("isInsideDropZone honors generous touch padding", () => {
  const rect = { left: 100, top: 100, right: 200, bottom: 200 };
  assert.equal(isInsideDropZone(150, 150, rect, 24), true);
  assert.equal(isInsideDropZone(80, 150, rect, 24), true);
  assert.equal(isInsideDropZone(70, 150, rect, 24), false);
  assert.equal(isInsideDropZone(230, 150, rect, 24), false);
});

test("calcScratchRatio handles empty buffer and half-transparent RGBA buffers safely", () => {
  assert.equal(calcScratchRatio(new Uint8ClampedArray([])), 0);

  // 4 pixels: 2 transparent (alpha 0), 2 opaque (alpha 255)
  const buf = new Uint8ClampedArray([
    0, 0, 0, 0,
    0, 0, 0, 0,
    255, 200, 200, 255,
    255, 200, 200, 255,
  ]);
  const ratio = calcScratchRatio(buf, 1);
  assert.ok(Math.abs(ratio - 0.5) < 1e-6);
  assert.ok(ratio >= 0.45);
});

test("advanceBlowMeter fills while holding, decays when released, and clamps to [0, 1]", () => {
  assert.ok(Math.abs(advanceBlowMeter(0, 600, true, 1200, 900) - 0.5) < 1e-6);
  assert.equal(advanceBlowMeter(0.8, 1000, true, 1200, 900), 1);
  assert.ok(Math.abs(advanceBlowMeter(0.5, 450, false, 1200, 900) - 0) < 1e-6);
  assert.equal(advanceBlowMeter(0.1, 1000, false, 1200, 900), 0);
});
