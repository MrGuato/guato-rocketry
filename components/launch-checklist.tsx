"use client";

import { useState, useSyncExternalStore } from "react";
import { checklists, checksBeforeLaunch, type CheckGroup, type RocketId } from "@/lib/checklist";
import { Choice } from "./choice";

const rockets = [
  { value: "jdn-1", label: "JD+N-1" },
  { value: "jd-1", label: "JD-1" },
] as const;

const storageKey = (rocket: RocketId) => `guato-rocketry-checklist-${rocket}`;
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

const freshFor = 48 * 60 * 60 * 1000;

function load(key: string) {
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return memory.get(key) ?? "";
  }
}

function read(key: string) {
  const [changed, ids = ""] = load(key).split("|");
  return `${ids && Date.now() - Number(changed) > freshFor ? "old" : "fresh"}|${ids}`;
}

function write(key: string, ids: string) {
  const value = `${Date.now()}|${ids}`;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    memory.set(key, value);
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function Group({
  group: { title, checks },
  done,
  onToggle,
}: {
  group: CheckGroup;
  done: Set<string>;
  onToggle: (id: string) => void;
}) {
  const count = checks.filter(({ id }) => done.has(id)).length;
  return (
    <section className="grid gap-x-10 gap-y-4 border-t border-rule-light py-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="text-title font-medium">{title}</h2>
        <p className="mt-2 font-mono text-label text-soft-light">
          {count} of {checks.length} done
        </p>
      </div>
      <ul className="lg:col-span-8">
        {checks.map(({ id, text }) => (
          <li key={id}>
            <label className="flex min-h-14 cursor-pointer items-start gap-4 py-3.5 text-lg leading-snug hover:bg-mist">
              <input
                type="checkbox"
                checked={done.has(id)}
                onChange={() => onToggle(id)}
                className="mt-0.5 size-6 shrink-0 cursor-pointer accent-ink [color-scheme:light]"
              />
              <span className="max-w-prose">{text}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LaunchChecklist() {
  const [rocket, setRocket] = useState<RocketId>("jdn-1");
  const key = storageKey(rocket);
  const saved = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => "fresh|",
  );
  const [age, ids] = saved.split("|");
  const done = new Set(ids.split(",").filter(Boolean));
  const { name, motor, before, after } = checklists[rocket];
  const required = checksBeforeLaunch(rocket);
  const left = required.filter(({ id }) => !done.has(id)).length;

  const flown = after.checks.some(({ id }) => done.has(id));
  const status =
    age === "old"
      ? "This list is old. Clear it and start again."
      : flown
        ? "Flight done. Clear the list before the next one."
        : left === 0
          ? "Ready for the countdown"
          : `Don't launch yet: ${left} ${left === 1 ? "check" : "checks"} left`;

  const toggle = (id: string) => {
    const next = new Set(done);
    if (!next.delete(id)) next.add(id);
    write(key, [...next].join(","));
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
        <Choice legend="Which rocket?" tone="light" options={rockets} value={rocket} onChange={setRocket} />
        <button
          type="button"
          onClick={() => write(key, "")}
          disabled={done.size === 0}
          className="min-h-11 rounded-control border border-ink/50 px-5 font-display font-medium transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear the list
        </button>
      </div>

      <div className="sticky top-0 z-10 -mx-3 mb-4 bg-paper px-3 py-4">
        <div role="status" className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="font-display text-title font-medium">
            {status}
          </p>
          <p className="font-mono text-label text-soft-light">
            {name}, {motor}
          </p>
        </div>
        <div aria-hidden="true" className="mt-3 h-1.5 bg-mist">
          <div
            className="h-full bg-celeste transition-[width]"
            style={{ width: `${((required.length - left) / required.length) * 100}%` }}
          />
        </div>
      </div>

      {before.map((group) => (
        <Group key={group.title} group={group} done={done} onToggle={toggle} />
      ))}

      <section className="my-6 bg-flag px-6 py-8 text-paper md:px-10">
        <h2 className="text-title font-medium">If it doesn&apos;t light</h2>
        <p className="mt-3 max-w-prose text-lg">
          Take the safety key out and wait 60 seconds after the last try. Nobody walks up to the pad before that.
        </p>
      </section>

      <Group group={after} done={done} onToggle={toggle} />
    </div>
  );
}
