"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { RocketModel } from "@/lib/spin-scene";
import type { Turntable } from "@/lib/turntable";

const quarterTurn = Math.PI / 4;

const turnButton =
  "min-h-11 rounded-control border border-ink/50 px-4 font-display font-medium transition-colors enabled:hover:border-ink disabled:opacity-50";

export function RocketSpinner({
  model,
  name,
  poster,
  alt,
}: {
  model: RocketModel;
  name: string;
  poster: StaticImageData;
  alt: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const turntable = useRef<Turntable | null>(null);
  const [status, setStatus] = useState<"waiting" | "ready" | "unavailable">("waiting");

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let cancelled = false;

    const start = async () => {
      try {
        const { createSpinScene } = await import("@/lib/spin-scene");
        const created = await createSpinScene(element, {
          model,
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        if (cancelled) {
          created.dispose();
          return;
        }
        turntable.current = created;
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
      turntable.current?.dispose();
      turntable.current = null;
    };
  }, [model]);

  useEffect(() => {
    const element = canvas.current;
    if (!element || status !== "ready") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        turntable.current?.spin();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [status]);

  return (
    <div>
      <div className="relative h-[min(44rem,66svh)] min-h-80 bg-mist">
        {status !== "ready" && (
          <Image src={poster} alt={alt} sizes="30rem" className="absolute inset-0 m-auto h-full w-auto max-w-none" />
        )}
        <canvas
          ref={canvas}
          role="img"
          aria-label={`${alt} Use the buttons to turn it.`}
          className={`absolute inset-0 size-full touch-pan-y cursor-grab active:cursor-grabbing ${status === "ready" ? "" : "invisible"}`}
        />
      </div>
      <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-4">
        <p className="text-soft-light">
          {status === "unavailable" ? "The 3D model didn't load, so this is a still picture." : "Drag it to turn it."}
        </p>
        {status !== "unavailable" && (
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={`Turn left, ${name}`}
              disabled={status !== "ready"}
              className={turnButton}
              onClick={() => turntable.current?.turn(-quarterTurn)}
            >
              Turn left
            </button>
            <button
              type="button"
              aria-label={`Turn right, ${name}`}
              disabled={status !== "ready"}
              className={turnButton}
              onClick={() => turntable.current?.turn(quarterTurn)}
            >
              Turn right
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
