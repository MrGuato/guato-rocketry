import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { formatDate, getLog, getLogEntry } from "@/lib/log";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getLog()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await getLogEntry((await params).slug);
  return entry ? { title: entry.title, description: entry.summary } : {};
}

export default async function LogEntryPage({ params }: Props) {
  const entry = await getLogEntry((await params).slug);
  if (!entry) notFound();

  return (
    <article>
      <header className="wrap pt-12 pb-14 md:pt-20 md:pb-20">
        <p className="font-mono text-label text-soft-dark">
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>, {entry.topic.toLowerCase()}
        </p>
        <h1 className="mt-5 max-w-5xl text-heading">{entry.title}</h1>
        <p className="mt-6 max-w-2xl text-xl leading-snug text-soft-dark">{entry.summary}</p>
      </header>
      <div className="bg-paper text-ink">
        <div className="wrap py-16 md:py-24">
          <div className="article max-w-[42rem]">
            {entry.photo && (
              <Image
                src={entry.photo.src}
                alt={entry.photo.alt}
                width={1344}
                height={1008}
                sizes="(min-width: 48rem) 42rem, 100vw"
                className="aspect-[4/3] w-full object-cover"
                priority
              />
            )}
            <Markdown>{entry.body}</Markdown>
          </div>
          <p className="mt-16 border-t border-rule-light pt-6">
            <Link href="/log" className="inline-block py-2 underline underline-offset-4">
              Back to the build log
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
