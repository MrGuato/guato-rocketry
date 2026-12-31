"use client";

import { useId, useState } from "react";
import { defaults, stability, type MotorId, type StabilityInput, type StabilityResult } from "@/lib/stability";
import { ProfileKey, RocketProfile } from "./rocket-profile";

const verdicts: Record<StabilityResult["verdict"], { title: string; detail: string }> = {
  unstable: {
    title: "Don't fly it",
    detail: "The margin is under 1 caliber. A gust can turn the rocket, and it may not turn back.",
  },
  stable: {
    title: "Stable",
    detail: "The margin is between 1 and 2 calibers, which is the range I'm designing for.",
  },
  overstable: {
    title: "Overstable",
    detail: "The margin is over 2 calibers. It will fly, but it turns into the wind more as it leaves the rod.",
  },
};

const motors: MotorId[] = ["E16-4", "F15-4"];

function Slider({
  label,
  unit,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id}>{label}</label>
        <span className="font-mono text-label tabular-nums">
          {value} {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={`${value} ${unit}`}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="range mt-1"
      />
    </div>
  );
}

export function StabilityLab() {
  const [input, setInput] = useState<StabilityInput>(defaults);
  const result = stability(input);
  const verdict = verdicts[result.verdict];
  const update = (change: Partial<StabilityInput>) => setInput((current) => ({ ...current, ...change }));

  return (
    <div className="grid gap-x-16 gap-y-10 border-y border-rule-dark py-10 lg:grid-cols-12 lg:py-14">
      <div className="space-y-10 lg:col-span-8">
        <RocketProfile result={result} finSpan={input.finSpan} tubeLength={input.tubeLength} />
        <ProfileKey result={result} />
        <div role="status" className="border-l-2 border-paper pl-5">
          <p className="font-display text-title font-medium">{verdict.title}</p>
          <p className="mt-1 max-w-prose text-soft-dark">{verdict.detail}</p>
        </div>
      </div>
      <div className="space-y-6 lg:col-span-4">
        <fieldset>
          <legend>Motor</legend>
          <div className="mt-3 grid grid-cols-2">
            {motors.map((motor) => (
              <label
                key={motor}
                className="flex min-h-11 cursor-pointer items-center justify-center border border-soft-dark font-mono text-label has-checked:border-paper has-checked:bg-paper has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-celeste"
              >
                <input
                  type="radio"
                  name="motor"
                  value={motor}
                  checked={input.motor === motor}
                  onChange={() => update({ motor })}
                  className="sr-only"
                />
                {motor}
              </label>
            ))}
          </div>
        </fieldset>
        <Slider label="Fin span" unit="mm" min={60} max={90} step={1} value={input.finSpan} onChange={(finSpan) => update({ finSpan })} />
        <Slider label="Body tube length" unit="mm" min={500} max={700} step={10} value={input.tubeLength} onChange={(tubeLength) => update({ tubeLength })} />
        <Slider label="Extra weight in the nose tip" unit="g" min={0} max={30} step={1} value={input.tipWeight} onChange={(tipWeight) => update({ tipWeight })} />
        <button
          type="button"
          onClick={() => setInput(defaults)}
          className="min-h-11 rounded-control border border-soft-dark px-5 font-display font-medium transition-colors hover:border-paper"
        >
          Reset to JD-1
        </button>
      </div>
    </div>
  );
}
