"use client";

import { useId } from "react";

type Option<T extends string> = { value: T; label: string };

const tones = {
  dark: "border-soft-dark has-checked:border-paper has-checked:bg-paper has-checked:text-ink",
  light: "border-ink/50 has-checked:border-ink has-checked:bg-ink has-checked:text-paper",
};

export function Choice<T extends string>({
  legend,
  hideLegend = false,
  tone = "dark",
  options,
  value,
  onChange,
}: {
  legend: string;
  hideLegend?: boolean;
  tone?: keyof typeof tones;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className={hideLegend ? "sr-only" : "mb-3"}>{legend}</legend>
      <div className="grid auto-cols-fr grid-flow-col">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex min-h-11 cursor-pointer items-center justify-center border px-4 text-center font-mono text-label has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-celeste ${tones[tone]}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
