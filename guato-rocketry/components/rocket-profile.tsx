import { airframe, type StabilityResult } from "@/lib/stability";

const { diameter, noseLength, tailHeight, finRoot, finTip, finSweep, finLow } = airframe;
const axis = 130;
const radius = diameter / 2;

export function RocketProfile({
  result,
  finSpan,
  tubeLength,
}: {
  result: StabilityResult;
  finSpan: number;
  tubeLength: number;
}) {
  const tail = noseLength + tubeLength;
  const end = tail + tailHeight;
  const rootEdge = end - finLow - finRoot;
  const tipEdge = rootEdge + finSweep;
  const fin = (side: 1 | -1) =>
    [
      [rootEdge, axis + side * radius],
      [tipEdge, axis + side * (radius + finSpan)],
      [tipEdge + finTip, axis + side * (radius + finSpan)],
      [rootEdge + finRoot, axis + side * radius],
    ]
      .map((point) => point.join(","))
      .join(" ");
  const nose = `M${noseLength} ${axis - radius}C${noseLength * 0.55} ${axis - radius} 16 ${axis - 12} 4 ${axis - 5}Q0 ${axis} 4 ${axis + 5}C16 ${axis + 12} ${noseLength * 0.55} ${axis + radius} ${noseLength} ${axis + radius}Z`;
  const { balancePoint, pressureCenter } = result;

  return (
    <svg
      viewBox="-10 0 980 260"
      role="img"
      aria-label={`Side view of JD-1. It balances ${Math.round(balancePoint)} mm from the nose tip and its pressure center is at ${Math.round(pressureCenter)} mm.`}
      className="w-full"
    >
      <polygon points={fin(1)} className="fill-flag" />
      <polygon points={fin(-1)} className="fill-flag" />
      <path d={nose} fill="#0f8a5f" />
      <rect x={noseLength} y={axis - radius} width={tubeLength} height={diameter} className="fill-mist" />
      <rect x={noseLength} y={axis - radius} width={19} height={diameter} className="fill-celeste" />
      <rect x={noseLength + 37} y={axis - radius} width={19} height={diameter} className="fill-celeste" />
      <rect x={tail - 45} y={axis - radius} width={25} height={diameter} className="fill-flag" />
      <rect x={tail} y={axis - radius} width={tailHeight} height={diameter} fill="#1b3478" />
      <rect x={end} y={axis - 20} width={19} height={40} fill="#1b3478" />
      <rect x={balancePoint - 2} y={14} width={4} height={232} className="fill-celeste" />
      <rect x={balancePoint - 11} y={axis - 11} width={22} height={22} className="fill-celeste stroke-ink" strokeWidth={3} />
      <rect x={pressureCenter - 2} y={14} width={4} height={232} className="fill-flag-light" />
      <circle cx={pressureCenter} cy={axis} r={12} className="fill-flag-light stroke-ink" strokeWidth={3} />
    </svg>
  );
}

export function ProfileKey({ result }: { result: StabilityResult }) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
      <div>
        <dt className="flex items-center gap-2.5 font-mono text-label text-soft-dark">
          <span aria-hidden="true" className="size-3 bg-celeste" />
          Balance point
        </dt>
        <dd className="mt-2 font-display text-title font-medium tabular-nums">{Math.round(result.balancePoint)} mm</dd>
      </div>
      <div>
        <dt className="flex items-center gap-2.5 font-mono text-label text-soft-dark">
          <span aria-hidden="true" className="size-3 rounded-full bg-flag-light" />
          Pressure center
        </dt>
        <dd className="mt-2 font-display text-title font-medium tabular-nums">{Math.round(result.pressureCenter)} mm</dd>
      </div>
      <div>
        <dt className="font-mono text-label text-soft-dark">Margin</dt>
        <dd className="mt-2 font-display text-title font-medium tabular-nums">{result.margin.toFixed(2)} calibers</dd>
      </div>
    </dl>
  );
}
