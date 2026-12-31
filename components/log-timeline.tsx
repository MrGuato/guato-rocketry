import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate, type LogEntry } from "@/lib/log";
import { gates } from "@/lib/program";

function Stop({ upcoming = false, aside, children }: { upcoming?: boolean; aside: ReactNode; children: ReactNode }) {
  return (
    <li className="group/stop relative pb-14 pl-9 last:pb-0 md:grid md:grid-cols-12 md:gap-x-8 md:pl-0">
      <span
        aria-hidden="true"
        className={`absolute top-3 bottom-0 left-[0.3125rem] border-l-2 group-last/stop:hidden md:left-[calc(25%-0.0625rem)] ${upcoming ? "border-dashed border-soft-light" : "border-ink"}`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-2 left-0 size-3 border-2 md:left-[calc(25%-0.375rem)] ${upcoming ? "border-celeste bg-paper" : "border-ink bg-ink"}`}
      />
      <div className="font-mono text-label text-soft-light md:col-span-3 md:pt-1.5 md:pr-6 md:text-right">{aside}</div>
      <div className="mt-2 md:col-span-9 md:mt-0 md:pl-4">{children}</div>
    </li>
  );
}

export function LogTimeline({ entries }: { entries: LogEntry[] }) {
  const next = gates.find(({ status }) => status === "next");
  return (
    <ol>
      {next && (
        <Stop upcoming aside="Next up">
          <h2 className="text-title font-medium">{next.title}</h2>
          <p className="mt-2 max-w-prose text-soft-light">{next.detail}</p>
        </Stop>
      )}
      {entries.map(({ slug, title, date, summary, topic, photo }) => (
        <Stop
          key={slug}
          aside={
            <>
              <time dateTime={date}>{formatDate(date)}</time>
              <span className="block">{topic}</span>
            </>
          }
        >
          <Link href={`/log/${slug}`} className="group block">
            <h2 className="text-title font-medium underline-offset-4 decoration-2 group-hover:underline">{title}</h2>
            <p className="mt-2 max-w-prose text-soft-light">{summary}</p>
            {photo && (
              <Image
                src={photo.src}
                alt={photo.alt}
                width={960}
                height={720}
                sizes="(min-width: 48rem) 36rem, 100vw"
                className="mt-6 aspect-[4/3] w-full max-w-xl object-cover"
              />
            )}
          </Link>
        </Stop>
      ))}
    </ol>
  );
}
