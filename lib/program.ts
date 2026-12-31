import type { PartId } from "./rocket-scene";

export type GateStatus = "done" | "next" | "later";

export type Gate = { title: string; detail: string; status: GateStatus };

export const gates: Gate[] = [
  {
    title: "Design JD-1",
    detail: "The CAD model, parts list, load cases and flight limits are written down.",
    status: "done",
  },
  {
    title: "Launch JD+N-1B",
    detail: "Build the vinegar bottle rocket with my son and launch it outside.",
    status: "next",
  },
  {
    title: "Fly JD+N-1",
    detail: "Build it from a gift-wrap tube and foam board, then fly it two or three times on a B6-2.",
    status: "later",
  },
  {
    title: "Print and build JD-1",
    detail: "Start with the thrust ring, cord collar and launch lugs. They are quick, and they show whether my tube measurements are right.",
    status: "later",
  },
  {
    title: "Weigh it and balance it",
    detail: "It has to weigh under 475 g with the E16-4 fitted and balance no more than 619 mm from the nose tip.",
    status: "later",
  },
  {
    title: "Get it inspected",
    detail: "An experienced club flyer checks the fins, lugs, motor retainer and my numbers.",
    status: "later",
  },
  {
    title: "First flight on the E16-4",
    detail: "At a club launch, off a 1.8 m rod, in wind under 5 mph.",
    status: "later",
  },
  {
    title: "Step up to the F15-4",
    detail: "Only after it has flown straight, the parachute has opened and nothing has cracked.",
    status: "later",
  },
];

export const gateLabels: Record<GateStatus, string> = {
  done: "Done",
  next: "Next",
  later: "Not started",
};

export type Spec = { label: string; value: string; note?: string };

export const jd1Specs: Spec[] = [
  { label: "Length", value: "881 mm", note: "34.7 in, retainer to nose tip" },
  { label: "Body diameter", value: "66 mm", note: "2.6 in, standard BT-80 tube" },
  { label: "Fin tip to fin tip", value: "216 mm", note: "8.5 in" },
  { label: "Ready to fly", value: "450 to 465 g", note: "Expected, with the E16-4 and glue" },
];

export type Part = {
  id: PartId;
  name: string;
  material: string;
  job: string;
  position: number;
};

export const jd1Parts: Part[] = [
  { id: "nose", name: "Nose cone", material: "Printed PETG", job: "Solid at the tip. That weight helps keep the rocket pointing forward.", position: 92.5 },
  { id: "chute", name: "Parachute", material: "Nylon, bought", job: "610 mm across, on 3 m of Kevlar cord tied around the motor tube.", position: 80.5 },
  { id: "tube", name: "Body tubes", material: "Cardboard, bought", job: "Two tubes joined with a coupler to give 640 mm of airframe.", position: 53 },
  { id: "tail", name: "Tail can", material: "Printed PETG", job: "Holds the fins, the motor tube and the thrust ring that takes the motor's push.", position: 21 },
  { id: "fins", name: "Four fins", material: "Printed PETG", job: "Printed flat so a hard landing should bend the plastic along its strands, not split its layers.", position: 16.1 },
  { id: "motor", name: "Motor", material: "Bought, 29 mm", job: "An E16-4 first, then an F15-4. The 4 is the delay in seconds between burnout and the parachute charge.", position: 8.6 },
  { id: "cap", name: "Retainer cap", material: "Printed PETG", job: "Screws on by hand and stops the motor from sliding out.", position: 2.6 },
];

export type Motor = {
  name: string;
  role: string;
  impulse: string;
  massLimit: string;
  low: number;
  high: number;
  feet: string;
};

export const jd1Motors: Motor[] = [
  { name: "Estes E16-4", role: "First flights", impulse: "33.7 N·s", massLimit: "475 g", low: 120, high: 155, feet: "400 to 500 ft" },
  { name: "Estes F15-4", role: "After that goes well", impulse: "49.6 N·s", massLimit: "500 g", low: 175, high: 250, feet: "575 to 820 ft" },
];

export const jd1Loads = [
  { name: "Knock on a fin tip", load: "41 N sideways", factor: "1.5" },
  { name: "Parachute cord snatch", load: "150 N on the nose beam", factor: "3" },
  { name: "Landing on the retainer", load: "258 N through the cap", factor: "1.5" },
];

export const launchLimits = [
  { rule: "Wind", mine: "Under 5 mph", code: "No more than 20 mph" },
  { rule: "Launch angle", mine: "Within 5° of vertical", code: "Within 30° of vertical" },
  { rule: "Distance from the pad", mine: "At least 30 ft", code: "At least 30 ft for motors above D" },
  { rule: "Liftoff weight", mine: "475 g on the E16-4, 500 g on the F15-4", code: "No more than 1,500 g" },
];

export const jdn1bSpecs: Spec[] = [
  { label: "Body", value: "Plastic bottle", note: "Clean, empty and never glass" },
  { label: "Nose", value: "Paper cone", note: "Taped to the base of the bottle" },
  { label: "Legs", value: "Three pencils", note: "They hold the cork off the ground" },
  { label: "Push", value: "Vinegar and soda", note: "The gas builds until the cork pops" },
];

export const jdn1Specs: Spec[] = [
  { label: "Body", value: "12 in", note: "Gift-wrap tube, 1.6 in across" },
  { label: "Nose", value: "Card and clay", note: "At least 0.55 oz, for balance" },
  { label: "Fins", value: "Foam board", note: "Four, on printed guide lines" },
  { label: "Motor", value: "Estes B6-2", note: "The only motor it is balanced for" },
];
