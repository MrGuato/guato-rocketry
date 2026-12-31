export type RocketId = "jdn-1" | "jd-1";

export type Check = { id: string; text: string };

export type CheckGroup = { title: string; checks: Check[] };

export type Checklist = { name: string; motor: string; before: CheckGroup[]; after: CheckGroup };

const shared = {
  solid: { id: "solid", text: "The fins, launch lugs and motor mount don't move when I push on them." },
  recovery: { id: "recovery", text: "The parachute, cord and knots have no burns, tears or frays." },
  controller: { id: "controller", text: "The launch controller has fresh batteries, and its safety key works." },
  sky: { id: "sky", text: "There are no clouds or aircraft where it will fly." },
  grass: { id: "grass", text: "There is no dry grass near the pad, and the blast deflector is on." },
  wadding: { id: "wadding", text: "Flame-resistant wadding goes in first, then the parachute. The parachute slides out easily." },
  key: { id: "key", text: "The safety key is in my pocket. Only then do I connect the starter." },
  armed: { id: "armed", text: "Everyone is back. Only now does the safety key go into the controller." },
  watching: { id: "watching", text: "Everyone is watching, and the sky and field are still clear." },
};

const after: CheckGroup = {
  title: "After it lands",
  checks: [
    { id: "reach", text: "It's somewhere safe to reach. If it's in a power line or a tall tree, it stays there." },
    { id: "cracks", text: "I looked over the fins, tail, nose and cord for cracks and burns." },
    { id: "log", text: "I wrote down the wind, the height and anything odd for the build log." },
  ],
};

export const checklists: Record<RocketId, Checklist> = {
  "jdn-1": {
    name: "JD+N-1",
    motor: "Estes B6-2",
    before: [
      {
        title: "At home",
        checks: [
          { id: "weight", text: "It weighs 3.5 oz or less, ready to fly." },
          { id: "nose", text: "The nose cone and its clay weigh at least 0.55 oz together, and the clay isn't loose." },
          { id: "balance", text: "It balances no more than 10.1 in from the nose tip, with the motor and parachute in." },
          { id: "motor", text: "The motor is a B6-2, the only one this rocket is balanced for." },
          shared.solid,
          shared.recovery,
          shared.controller,
        ],
      },
      {
        title: "At the field",
        checks: [
          { id: "field", text: "The field is open and at least 200 ft across." },
          { id: "wind", text: "The wind is 20 mph or less, the most the safety code allows." },
          shared.sky,
          shared.grass,
        ],
      },
      {
        title: "At the pad",
        checks: [
          shared.wadding,
          { id: "seated", text: "The motor is seated and can't slide out." },
          { id: "rod", text: "The launch rod points straight up, and its end is capped or above eye level." },
          shared.key,
        ],
      },
      {
        title: "Before the countdown",
        checks: [
          { id: "distance", text: "Everyone is at least 15 ft back, with an adult next to each child." },
          shared.watching,
          shared.armed,
        ],
      },
    ],
    after,
  },
  "jd-1": {
    name: "JD-1",
    motor: "Estes E16-4",
    before: [
      {
        title: "At home",
        checks: [
          { id: "inspected", text: "An experienced flyer has inspected the rocket and my numbers." },
          { id: "weight", text: "It weighs under 475 g with the E16-4 fitted." },
          { id: "balance", text: "It balances no more than 619 mm from the nose tip, with the motor in." },
          shared.solid,
          shared.recovery,
          shared.controller,
        ],
      },
      {
        title: "At the field",
        checks: [
          { id: "club", text: "This is a club launch, on a field at least 1,000 ft across." },
          { id: "wind", text: "The wind is under 5 mph." },
          shared.sky,
          shared.grass,
        ],
      },
      {
        title: "At the pad",
        checks: [
          shared.wadding,
          { id: "seated", text: "The motor is seated and the retainer cap is screwed on." },
          { id: "rod", text: "The 1.8 m rod is within 5° of vertical, and its end is capped or above eye level." },
          shared.key,
        ],
      },
      {
        title: "Before the countdown",
        checks: [
          { id: "distance", text: "Everyone is at least 30 ft back, with an adult next to each child." },
          shared.watching,
          shared.armed,
        ],
      },
    ],
    after,
  },
};

export const checksBeforeLaunch = (rocket: RocketId) => checklists[rocket].before.flatMap(({ checks }) => checks);
