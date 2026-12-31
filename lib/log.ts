import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export type LogEntry = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  topic: string;
  photo?: { src: string; alt: string };
  body: string;
};

const directory = path.join(process.cwd(), "content/log");

const required = ["title", "date", "summary", "topic"] as const;

function parse(file: string, source: string): LogEntry {
  const { data, content } = matter(source);
  for (const key of required) {
    if (!data[key]) throw new Error(`content/log/${file} is missing "${key}"`);
  }
  if (data.photo && !data.photoAlt) throw new Error(`content/log/${file} has a photo but no "photoAlt"`);
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    date,
    summary: data.summary,
    topic: data.topic,
    photo: data.photo ? { src: data.photo, alt: data.photoAlt } : undefined,
    body: content,
  };
}

export async function getLog(): Promise<LogEntry[]> {
  const files = (await readdir(directory)).filter((file) => file.endsWith(".md"));
  const entries = await Promise.all(
    files.map(async (file) => parse(file, await readFile(path.join(directory, file), "utf8"))),
  );
  return entries.sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export async function getLogEntry(slug: string) {
  return (await getLog()).find((entry) => entry.slug === slug);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
