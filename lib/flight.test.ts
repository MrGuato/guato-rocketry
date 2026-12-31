import assert from "node:assert/strict";
import { test } from "node:test";
import { flightMotors, phaseAt, sampleAt, simulateFlight, totalImpulse } from "./flight.ts";

const near = (actual: number, expected: number, tolerance: number) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`);

const small = simulateFlight("E16-4");
const large = simulateFlight("F15-4");

test("thrust curves add up to the published total impulse", () => {
  near(totalImpulse(flightMotors["E16-4"].curve), 33.6, 0.3);
  near(totalImpulse(flightMotors["F15-4"].curve), 49.6, 0.3);
});

test("heights stay inside the ranges on the JD-1 page", () => {
  assert.ok(small.events.top.height >= 120 && small.events.top.height <= 155);
  assert.ok(large.events.top.height >= 175 && large.events.top.height <= 250);
});

test("rod speeds match the figures next to the launch limits", () => {
  near(large.rodSpeed, 10.5, 0.2);
  near(small.rodSpeed, 11.5, 0.2);
});

test("the parachute charge fires four seconds after burnout", () => {
  near(small.events.parachute.time - small.events.burnout.time, 4, 0.01);
  near(large.events.parachute.time - large.events.burnout.time, 4, 0.01);
});

test("it comes down slowly and lands at zero", () => {
  near(small.events.landing.speed, -5.5, 0.3);
  assert.equal(small.events.landing.height, 0);
});

test("samples and phases follow the flight", () => {
  assert.equal(sampleAt(small, 0).height, 0);
  assert.equal(phaseAt(small, 0), "On the pad");
  assert.equal(phaseAt(small, 1), "Under power");
  assert.equal(phaseAt(small, 4), "Coasting");
  assert.equal(phaseAt(small, 20), "Under parachute");
  assert.equal(phaseAt(small, 100), "Landed");
});
