import type { MotorId } from "./stability";

export type FlightSample = { time: number; height: number; speed: number };

export type FlightEventId = "burnout" | "top" | "parachute" | "landing";

export type FlightEvent = FlightSample & { id: FlightEventId };

export type Flight = {
  motor: MotorId;
  samples: FlightSample[];
  events: Record<FlightEventId, FlightEvent>;
  rodSpeed: number;
  topSpeed: number;
};

type ThrustPoint = [seconds: number, newtons: number];

type MotorData = { curve: ThrustPoint[]; propellant: number; delay: number; liftoffMass: number };

export const flightMotors: Record<MotorId, MotorData> = {
  "E16-4": {
    curve: [
      [0, 0], [0.15, 1.371], [0.186, 1.92], [0.206, 3.387], [0.242, 5.587], [0.252, 7.422], [0.277, 8.705],
      [0.333, 13.474], [0.359, 15.858], [0.374, 16.592], [0.394, 18.609], [0.435, 21.544], [0.476, 24.661],
      [0.521, 26.44], [0.643, 21.72], [0.725, 20.432], [0.821, 19.511], [0.898, 18.958], [1.025, 18.219],
      [1.142, 18.032], [1.259, 17.844], [1.396, 17.472], [1.569, 17.282], [1.757, 17.275], [1.895, 17.086],
      [2.027, 17.816], [2.042, 12.494], [2.052, 8.457], [2.063, 4.97], [2.09, 0],
    ],
    propellant: 0.04,
    delay: 4,
    liftoffMass: 0.458,
  },
  "F15-4": {
    curve: [
      [0, 0], [0.148, 7.638], [0.228, 12.253], [0.294, 16.391], [0.353, 20.21], [0.382, 22.756], [0.419, 25.26],
      [0.477, 23.074], [0.52, 20.845], [0.593, 19.093], [0.688, 17.5], [0.855, 16.225], [1.037, 15.427],
      [1.205, 14.948], [1.423, 14.627], [1.452, 15.741], [1.503, 14.785], [1.736, 14.623], [1.955, 14.303],
      [2.21, 14.141], [2.494, 13.819], [2.763, 13.338], [3.12, 13.334], [3.382, 13.013], [3.404, 9.352],
      [3.418, 4.895], [3.45, 0],
    ],
    propellant: 0.06,
    delay: 4,
    liftoffMass: 0.48,
  },
};

const gravity = 9.81;
const airDensity = 1.225;
const bodyArea = Math.PI * 0.033 ** 2;
const bodyDrag = 0.65;
const parachuteArea = Math.PI * 0.305 ** 2;
const parachuteDrag = 0.75;
const parachuteOpening = 0.5;
const guidedLength = 1.6;
const step = 0.002;
const sampleEvery = 0.05;

function thrustAt(curve: ThrustPoint[], time: number) {
  const next = curve.findIndex(([seconds]) => seconds >= time);
  if (next <= 0) return 0;
  const [t0, f0] = curve[next - 1];
  const [t1, f1] = curve[next];
  return f0 + ((f1 - f0) * (time - t0)) / (t1 - t0);
}

export function totalImpulse(curve: ThrustPoint[]) {
  return curve.slice(1).reduce((total, [time, force], index) => {
    const [previousTime, previousForce] = curve[index];
    return total + ((time - previousTime) * (force + previousForce)) / 2;
  }, 0);
}

export function simulateFlight(motor: MotorId): Flight {
  const { curve, propellant, delay, liftoffMass } = flightMotors[motor];
  const burnTime = curve[curve.length - 1][0];
  const ejection = burnTime + delay;
  const impulse = totalImpulse(curve);

  let time = 0;
  let height = 0;
  let speed = 0;
  let spent = 0;
  let rodSpeed = 0;
  let topSpeed = 0;
  let nextSample = 0;
  const samples: FlightSample[] = [];
  const events: Partial<Flight["events"]> = {};
  const mark = (id: FlightEventId) => {
    events[id] ??= { id, time, height, speed };
  };

  while (time < 300) {
    if (time >= nextSample) {
      samples.push({ time, height, speed });
      nextSample += sampleEvery;
    }
    const thrust = thrustAt(curve, time);
    spent += thrust * step;
    const mass = liftoffMass - (propellant * spent) / impulse;
    const opened = Math.min(1, Math.max(0, (time - ejection) / parachuteOpening));
    const dragArea = bodyDrag * bodyArea + opened * parachuteDrag * parachuteArea;
    const drag = 0.5 * airDensity * dragArea * speed * Math.abs(speed);
    const acceleration = (thrust - drag) / mass - gravity;
    const onPad = height === 0 && acceleration < 0 && time < burnTime;

    if (!onPad) {
      speed += acceleration * step;
      height += speed * step;
    }
    time += step;
    topSpeed = Math.max(topSpeed, speed);
    if (!rodSpeed && height >= guidedLength) rodSpeed = speed;
    if (time >= burnTime) mark("burnout");
    if (events.burnout && speed <= 0) mark("top");
    if (time >= ejection) mark("parachute");
    if (events.top && height <= 0) {
      height = 0;
      mark("landing");
      break;
    }
  }
  samples.push({ time, height, speed });
  return { motor, samples, events: events as Flight["events"], rodSpeed, topSpeed };
}

export function sampleAt({ samples }: Flight, time: number): FlightSample {
  const next = samples.findIndex((sample) => sample.time >= time);
  if (next < 0) return samples[samples.length - 1];
  if (next === 0) return samples[0];
  const before = samples[next - 1];
  const after = samples[next];
  const ratio = (time - before.time) / (after.time - before.time);
  return {
    time,
    height: before.height + (after.height - before.height) * ratio,
    speed: before.speed + (after.speed - before.speed) * ratio,
  };
}

export type FlightPhase = "On the pad" | "Under power" | "Coasting" | "Falling" | "Under parachute" | "Landed";

export function phaseAt({ events }: Flight, time: number): FlightPhase {
  if (time <= 0) return "On the pad";
  if (time >= events.landing.time) return "Landed";
  if (time >= events.parachute.time) return "Under parachute";
  if (time >= events.top.time) return "Falling";
  if (time >= events.burnout.time) return "Coasting";
  return "Under power";
}
