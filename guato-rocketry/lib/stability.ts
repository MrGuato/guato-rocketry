export type MotorId = "E16-4" | "F15-4";

export type StabilityInput = {
  motor: MotorId;
  finSpan: number;
  tubeLength: number;
  tipWeight: number;
};

export type StabilityResult = {
  length: number;
  mass: number;
  balancePoint: number;
  pressureCenter: number;
  margin: number;
  verdict: "unstable" | "stable" | "overstable";
};

export const airframe = {
  diameter: 66,
  noseLength: 138,
  tailHeight: 84,
  finRoot: 70,
  finTip: 36,
  finSweep: 34,
  finLow: 8,
};

export const defaults: StabilityInput = {
  motor: "E16-4",
  finSpan: 75,
  tubeLength: 640,
  tipWeight: 0,
};

const motorMass: Record<MotorId, number> = { "E16-4": 81, "F15-4": 103 };

const cadMass = 449.7;
const cadBalancePoint = 581.66;
const tubeMassPerMm = 0.0628;
const couplerMass = 14;
const parachuteMass = 34;
const finSetMass = 48;
const noseBalance = 77;
const tipWeightPosition = 45;

const { diameter, noseLength, tailHeight, finRoot, finTip, finSweep, finLow } = airframe;

type PointMass = [mass: number, position: number];

const sum = (items: PointMass[]) => items.reduce((total, [mass]) => total + mass, 0);
const moment = (items: PointMass[]) =>
  items.reduce((total, [mass, position]) => total + mass * position, 0);

const finRootEdge = (tubeLength: number) =>
  noseLength + tubeLength + tailHeight - finLow - finRoot;

const finCentroid =
  (finSweep * (finRoot + 2 * finTip) + finRoot ** 2 + finRoot * finTip + finTip ** 2) /
  (3 * (finRoot + finTip));

function knownMasses({ motor, finSpan, tubeLength }: Omit<StabilityInput, "tipWeight">): PointMass[] {
  return [
    [motorMass[motor], noseLength + tubeLength + 43],
    [tubeMassPerMm * tubeLength, noseLength + tubeLength / 2],
    [couplerMass, noseLength + 280],
    [parachuteMass, tubeLength + 50],
    [finSetMass * (finSpan / defaults.finSpan), finRootEdge(tubeLength) + finCentroid],
  ];
}

const tailBalance = (tubeLength: number) => tubeLength + 175;

const cadKnown = knownMasses({ ...defaults, motor: "F15-4" });
const cadRemainder = cadMass - sum(cadKnown);
const tailMass =
  (cadMass * cadBalancePoint - moment(cadKnown) - noseBalance * cadRemainder) /
  (tailBalance(defaults.tubeLength) - noseBalance);
const noseMass = cadRemainder - tailMass;

export function pressureCenter(finSpan: number, tubeLength: number) {
  const radius = diameter / 2;
  const midChord = Math.hypot(finSpan, finSweep + finTip / 2 - finRoot / 2);
  const interference = 1 + radius / (finSpan + radius);
  const finForce =
    (interference * 16 * (finSpan / diameter) ** 2) /
    (1 + Math.sqrt(1 + ((2 * midChord) / (finRoot + finTip)) ** 2));
  const finPosition =
    finRootEdge(tubeLength) +
    ((finSweep / 3) * (finRoot + 2 * finTip)) / (finRoot + finTip) +
    (finRoot + finTip - (finRoot * finTip) / (finRoot + finTip)) / 6;
  const noseForce = 2;
  const nosePosition = 0.466 * noseLength;
  return (noseForce * nosePosition + finForce * finPosition) / (noseForce + finForce);
}

export function stability(input: StabilityInput): StabilityResult {
  const masses: PointMass[] = [
    ...knownMasses(input),
    [noseMass, noseBalance],
    [tailMass, tailBalance(input.tubeLength)],
    [input.tipWeight, tipWeightPosition],
  ];
  const mass = sum(masses);
  const balancePoint = moment(masses) / mass;
  const center = pressureCenter(input.finSpan, input.tubeLength);
  const margin = (center - balancePoint) / diameter;
  return {
    length: noseLength + input.tubeLength + tailHeight,
    mass,
    balancePoint,
    pressureCenter: center,
    margin,
    verdict: margin < 1 ? "unstable" : margin > 2 ? "overstable" : "stable",
  };
}
