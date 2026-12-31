import Image from "next/image";
import { jd1Parts } from "@/lib/program";
import exploded from "@/public/images/jd-1-exploded.webp";
import explodedTall from "@/public/images/jd-1-exploded-tall.webp";

const alt =
  "JD-1 taken apart in a line: retainer cap, motor, tail can with four fins, two body tubes, parachute and nose cone.";

export function ExplodedView({ numbered = false }: { numbered?: boolean }) {
  return (
    <>
      <div className={`relative hidden md:block ${numbered ? "pt-14" : ""}`}>
        {numbered && (
          <ol aria-hidden="true">
            {jd1Parts.map((part, index) => (
              <li
                key={part.name}
                style={{ left: `${part.position}%` }}
                className={`absolute top-0 flex -translate-x-1/2 flex-col items-center font-mono text-label ${part.name === "Four fins" ? "h-15" : "h-1/2"}`}
              >
                <span className="flex size-7 items-center justify-center bg-ink text-paper">{index + 1}</span>
                <span className="w-px grow bg-ink" />
              </li>
            ))}
          </ol>
        )}
        <Image src={exploded} alt={alt} sizes="100vw" className="relative w-full" />
      </div>
      <Image src={explodedTall} alt={alt} sizes="60vw" className="mx-auto w-3/5 max-w-64 md:hidden" />
    </>
  );
}
