"use client";

import { useEffect, useId, useState } from "react";
import { phaseAt, sampleAt, simulateFlight, type Flight, type FlightEventId } from "@/lib/flight";
import type { MotorId } from "@/lib/stability";
import { Choice } from "./choice";

const flights: Record<MotorId, Flight> = {
  "E16-4": simulateFlight("E16-4"),
  "F15-4": simulateFlight("F15-4"),
};

const motors = [
  { value: "E16-4", label: "E16-4" },
  { value: "F15-4", label: "F15-4" },
] as const;

const eventNames: Record<FlightEventId, string> = {
  burnout: "Motor burns out",
  top: "Highest point",
  parachute: "Parachute charge fires",
  landing: "Landing",
};

const longest = 55;
const highest = 260;
const heightTicks = [0, 100, 200];
const timeTicks = [0, 10, 20, 30, 40, 50];
const playbackRate = 2;

const x = (time: number) => (time / longest) * 100;
const y = (height: number) => 100 - (height / highest) * 100;
const line = ({ samples }: Flight) =>
  samples.map(({ time, height }, index) => `${index ? "L" : "M"}${x(time).toFixed(2)} ${y(height).toFixed(2)}`).join("");

const paths: Record<MotorId, string> = { "E16-4": line(flights["E16-4"]), "F15-4": line(flights["F15-4"]) };

const seconds = (time: number) => `${time.toFixed(1)} s`;
const meters = (height: number) => `${Math.round(height)} m`;

export function FlightReplay() {
  const id = useId();
  const [motor, setMotor] = useState<MotorId>("E16-4");
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const flight = flights[motor];
  const end = flight.events.landing.time;
  const other = motor === "E16-4" ? "F15-4" : "E16-4";
  const { height, speed } = sampleAt(flight, time);
  const phase = phaseAt(flight, time);
  const events = Object.values(flight.events).sort((a, b) => a.time - b.time);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    const advance = (stamp: number) => {
      const elapsed = ((stamp - last) / 1000) * playbackRate;
      last = stamp;
      setTime((current) => Math.min(current + elapsed, end));
      frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [playing, end]);

  const running = playing && time < end;

  const toggle = () => {
    if (running) return setPlaying(false);
    if (time >= end) setTime(0);
    setPlaying(true);
  };

  const jump = (next: number) => {
    setPlaying(false);
    setTime(next);
  };

  const choose = (next: MotorId) => {
    setMotor(next);
    jump(0);
  };

  return (
    <div className="grid gap-x-16 gap-y-10 border-y border-current/30 py-10 lg:grid-cols-12 lg:py-14">
      <div className="lg:col-span-8">
        <div
          role="img"
          aria-label={`Height over time on the ${motor}: up to ${meters(flight.events.top.height)} in ${seconds(flight.events.top.time)}, then down under the parachute until ${seconds(end)}.`}
          className="relative ml-12 h-72 border-b border-l border-current/50 md:h-96"
        >
          {heightTicks.map((tick) => (
            <span
              key={tick}
              style={{ top: `${y(tick)}%` }}
              className="absolute right-full -translate-y-1/2 pr-2.5 font-mono text-label whitespace-nowrap"
            >
              {tick} m
            </span>
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
            {heightTicks.slice(1).map((tick) => (
              <path key={tick} d={`M0 ${y(tick)}H100`} stroke="currentColor" strokeOpacity="0.2" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={paths[other]} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
            <path d={paths[motor]} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {events.map((event) => (
            <span
              key={event.id}
              style={{ left: `${x(event.time)}%`, top: `${y(event.height)}%` }}
              className="absolute size-2 -translate-1/2 bg-current"
            />
          ))}
          <span
            style={{ left: `${x(time)}%`, top: `${y(height)}%` }}
            className="absolute size-5 -translate-1/2 rounded-full border-2 border-paper bg-flag"
          />
        </div>
        <div aria-hidden="true" className="relative ml-12 h-7 font-mono text-label">
          {timeTicks.map((tick) => (
            <span key={tick} style={{ left: `${x(tick)}%` }} className="absolute -translate-x-1/2 pt-2 first:translate-x-0">
              {tick}
              {tick === 0 && " s"}
            </span>
          ))}
        </div>
        <p className="mt-5 font-mono text-label opacity-80">Dashed line: the {other} on the same scale.</p>
      </div>

      <div className="space-y-7 lg:col-span-4">
        <Choice legend="Motor" options={motors} value={motor} onChange={choose} />
        <div>
          <label htmlFor={id} className="flex items-baseline justify-between gap-4">
            Time since ignition
            <span className="font-mono text-label tabular-nums">{seconds(time)}</span>
          </label>
          <input
            id={id}
            type="range"
            min={0}
            max={end}
            step="any"
            value={time}
            aria-valuetext={`${seconds(time)}, ${meters(height)}, ${phase.toLowerCase()}`}
            onChange={(event) => jump(event.target.valueAsNumber)}
            onKeyDown={(event) => {
              const direction = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
              if (!direction) return;
              event.preventDefault();
              jump(Math.max(0, Math.min(end, time + direction * 0.5)));
            }}
            className="range mt-1"
          />
          <button
            type="button"
            onClick={toggle}
            className="mt-2 min-h-12 w-full rounded-control bg-paper px-6 font-display font-medium text-ink transition-colors hover:bg-celeste"
          >
            {running ? "Pause" : time >= end ? "Fly it again" : time > 0 ? "Keep going" : "Launch"}
          </button>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
          <div className="col-span-2">
            <dt className="opacity-80">Right now</dt>
            <dd className="font-display text-title font-medium">{phase}</dd>
          </div>
          <div>
            <dt className="opacity-80">Height</dt>
            <dd className="font-display text-title font-medium tabular-nums">{meters(height)}</dd>
          </div>
          <div>
            <dt className="opacity-80">Speed</dt>
            <dd className="font-display text-title font-medium tabular-nums">{Math.abs(speed).toFixed(0)} m/s</dd>
          </div>
        </dl>
      </div>

      <ol className="grid border-t border-current/30 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
        {events.map((event) => (
          <li key={event.id} className="border-b border-current/30">
            <button type="button" onClick={() => jump(event.time)} className="group w-full py-4 pr-4 text-left">
              <span className="font-mono text-label tabular-nums">{seconds(event.time)}</span>
              <span className="mt-1 block font-display text-lg font-medium underline-offset-4 group-hover:underline">
                {eventNames[event.id]}
              </span>
              <span className="tabular-nums opacity-80">{meters(event.height)} up</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
