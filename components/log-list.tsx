import Link from "next/link";
import { formatDate, type LogEntry } from "@/lib/log";

export function LogList({ entries, level = "h2" }: { entries: LogEntry[]; level?: "h2" | "h3" }) {
  const Heading = level;
  if (entries.length === 0) {
    return <p className="border-t border-rule-light py-8">No entries yet. The first one goes up when the next part is built.</p>;
  }
  return (
    <ul className="border-t border-rule-light">
      {entries.map(({ slug, title, date, summary, topic }) => (
        <li key={slug} className="border-b border-rule-light">
          <Link href={`/log/${slug}`} className="group grid gap-x-8 gap-y-2 py-7 md:grid-cols-12">
            <p className="font-mono text-label text-soft-light md:col-span-3 md:pt-1.5">
              <time dateTime={date}>{formatDate(date)}</time>
              <span className="block">{topic}</span>
            </p>
            <Heading className="text-title font-medium underline-offset-4 decoration-2 group-hover:underline md:col-span-4">
              {title}
            </Heading>
            <p className="max-w-prose text-soft-light md:col-span-5 md:pt-0.5">{summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
