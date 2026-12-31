"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { jd1Parts } from "@/lib/program";
import type { PartId, RocketScene } from "@/lib/rocket-scene";
import poster from "@/public/images/jd-1-exploded-tall.webp";
import { Choice } from "./choice";

type Status = "waiting" | "ready" | "unavailable";

const layouts = [
  { value: "together", label: "Put together" },
  { value: "apart", label: "Taken apart" },
] as const;

type Layout = (typeof layouts)[number]["value"];

const quarterTurn = Math.PI / 4;

const turnButton =
  "min-h-11 rounded-control border border-ink/50 px-4 font-display font-medium transition-colors hover:border-ink";

export function PartViewer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<RocketScene | null>(null);
  const [status, setStatus] = useState<Status>("waiting");
  const [layout, setLayout] = useState<Layout>("apart");
  const [selected, setSelected] = useState<PartId | null>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let cancelled = false;

    const start = async () => {
      try {
        const { createRocketScene } = await import("@/lib/rocket-scene");
        const created = await createRocketScene(element, {
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onSelect: (part) => setSelected((current) => (current === part ? null : part)),
        });
        if (cancelled) {
          created.dispose();
          return;
        }
        scene.current = created;
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("unavailable");
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void start();
      },
      { rootMargin: "400px" },
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.setView({ apart: layout === "apart", selected });
  }, [layout, selected, status]);

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="sticky top-0 z-10 -mx-2 self-start bg-paper px-2 pb-4 lg:top-8 lg:col-span-6 lg:mx-0 lg:px-0 lg:pb-0">
        <div className="relative h-[44svh] min-h-64 bg-mist lg:h-[min(48rem,calc(100svh-9rem))] lg:min-h-[30rem]">
          {status !== "ready" && (
            <Image
              src={poster}
              alt="JD-1 taken apart in a line, from the nose cone at the top to the motor retainer cap at the bottom."
              sizes="16rem"
              className="absolute inset-0 m-auto h-[92%] w-auto"
            />
          )}
          <canvas
            ref={canvas}
            role="img"
            aria-label="3D model of JD-1. Use the buttons to turn it, take it apart or pick out a part."
            className={`absolute inset-0 size-full touch-pan-y cursor-grab active:cursor-grabbing ${status === "ready" ? "" : "invisible"}`}
          />
        </div>
        {status !== "unavailable" && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <Choice legend="JD-1 layout" hideLegend tone="light" options={layouts} value={layout} onChange={setLayout} />
            <div className="flex gap-2 max-lg:hidden">
              <button type="button" className={turnButton} onClick={() => scene.current?.turn(-quarterTurn)}>
                Turn left
              </button>
              <button type="button" className={turnButton} onClick={() => scene.current?.turn(quarterTurn)}>
                Turn right
              </button>
            </div>
          </div>
        )}
        <p className="mt-3 text-soft-light max-lg:sr-only">
          {status === "unavailable"
            ? "The 3D model didn't load, so this is a still picture. The parts are all listed."
            : "Drag the rocket to turn it. Tap a part to pick it out."}
        </p>
      </div>

      <ol className="border-t border-rule-light lg:col-span-6">
        {jd1Parts.map(({ id, name, material, job }, index) => (
          <li key={id} className="border-b border-rule-light">
            <button
              type="button"
              aria-pressed={selected === id}
              onClick={() => setSelected(selected === id ? null : id)}
              className="grid w-full grid-cols-[1.75rem_1fr] gap-x-4 py-5 text-left transition-colors hover:bg-mist aria-pressed:bg-mist"
            >
              <span
                aria-hidden="true"
                className={`flex size-7 items-center justify-center font-mono text-label ${selected === id ? "bg-celeste text-ink" : "bg-ink text-paper"}`}
              >
                {index + 1}
              </span>
              <span className="pr-4">
                <span className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <span className="font-display text-title font-medium tracking-tight">{name}</span>
                  <span className="text-soft-light">{material}</span>
                </span>
                <span className="mt-1 block max-w-prose">{job}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
