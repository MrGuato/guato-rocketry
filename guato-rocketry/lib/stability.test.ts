import assert from "node:assert/strict";
import { test } from "node:test";
import { defaults, pressureCenter, stability } from "./stability.ts";

const near = (actual: number, expected: number, tolerance: number) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`);

test("matches the CAD mass and balance point with the F15-4", () => {
  const result = stability({ ...defaults, motor: "F15-4" });
  near(result.mass, 449.7, 0.01);
  near(result.balancePoint, 581.66, 0.01);
  near(result.margin, 1.58, 0.01);
});

test("the lighter E16-4 moves the balance point forward by about 12 mm", () => {
  const result = stability(defaults);
  near(result.mass, 427.7, 0.01);
  near(result.balancePoint, 569.3, 0.1);
  near(result.margin, 1.76, 0.01);
});

test("matches the pressure center used for the no-fly balance limit", () => {
  near(pressureCenter(75, 640) - 66, 619.6, 0.1);
});

test("nose weight and larger fins both add margin", () => {
  const base = stability(defaults).margin;
  assert.ok(stability({ ...defaults, tipWeight: 20 }).margin > base);
  assert.ok(stability({ ...defaults, finSpan: 90 }).margin > base);
});

test("small fins on a short tube fall below one caliber", () => {
  const result = stability({ ...defaults, motor: "F15-4", finSpan: 60, tubeLength: 500 });
  assert.equal(result.verdict, "unstable");
});
