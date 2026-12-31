"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { jd1Parts } from "@/lib/program";
import cap from "@/public/images/layers/cap.webp";
import chute from "@/public/images/layers/chute.webp";
import finBack from "@/public/images/layers/fin1.webp";
import finTop from "@/public/images/layers/fin2.webp";
import finFront from "@/public/images/layers/fin3.webp";
import finBottom from "@/public/images/layers/fin0.webp";
import motor from "@/public/images/layers/motor.webp";
import nose from "@/public/images/layers/nose.webp";
import tabBottom from "@/public/images/layers/tab0.webp";
import tail from "@/public/images/layers/tail.webp";
import tube from "@/public/images/layers/tube.webp";
import boxes from "@/public/images/layers/boxes.json";

type Layer = { image: StaticImageData; box: keyof typeof boxes; along: number; across?: number };

const frameLength = 1530;
const centering = 103;

const layers: Layer[] = [
  { image: finBack, box: "fin1", along: -20, across: 1 },
  { image: finTop, box: "fin2", along: -20, across: 1 },
  { image: motor, box: "motor", along: -150 },
  { image: chute, box: "chute", along: 500 },
  { image: tabBottom, box: "tab0", along: -20, across: 1 },
  { image: tail, box: "tail", along: -20 },
  { image: nose, box: "nose", along: 396 },
  { image: tube, box: "tube", along: 165 },
  { image: cap, box: "cap", along: -190 },
  { image: finBottom, box: "fin0", along: -20, across: 1 },
  { image: finFront, box: "fin3", along: -20, across: 1 },
];

const share = (millimeters: number) => (millimeters / frameLength) * 100;

const above = new Set(["motor", "fins", "tube", "chute"]);

export function ExplodedView({ children }: { children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const pinned = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 34rem)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!pinned.matches) return element.style.removeProperty("--spread");
      const { top, height } = element.getBoundingClientRect();
      const range = height - window.innerHeight;
      const progress = Math.min(1, Math.max(0, (-top / range - 0.08) / 0.72));
      element.style.setProperty("--spread", (progress * progress * (3 - 2 * progress)).toFixed(4));
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    pinned.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      pinned.removeEventListener("change", request);
    };
  }, []);

  return (
    <div ref={section} className="take-apart" style={{ "--spread": 1 } as CSSProperties}>
      <div className="take-apart-stage">
        <div className="wrap">{children}</div>
        <div className="take-apart-frame">
          <div
            role="img"
            aria-label="JD-1 taken apart in a line: retainer cap, motor, tail can with four fins, body tubes, parachute and nose cone."
            className="take-apart-rocket"
          >
            {layers.map(({ image, box, along, across = 0 }) => {
              const { left, top, width, drift } = boxes[box];
              return (
                <Image
                  key={box}
                  src={image}
                  alt=""
                  unoptimized
                  style={
                    {
                      left: `${left}%`,
                      top: `${top}%`,
                      width: `${width}%`,
                      "--start": share(centering),
                      "--along": share(along - centering),
                      "--across": share(across * drift),
                    } as CSSProperties
                  }
                />
              );
            })}
            <ul aria-hidden="true" className="take-apart-names">
              {jd1Parts.map(({ id, name, position }) => (
                <li key={id} data-above={above.has(id)} style={{ "--position": position } as CSSProperties}>
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
