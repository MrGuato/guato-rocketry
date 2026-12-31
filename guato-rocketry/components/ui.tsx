import Link from "next/link";
import type { ReactNode } from "react";

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-label">
      <span aria-hidden="true" className="size-2 shrink-0 bg-celeste" />
      {children}
    </p>
  );
}

const tones = {
  light: "bg-paper text-ink hover:bg-celeste",
  dark: "bg-ink text-paper hover:bg-navy",
};

export function ButtonLink({
  href,
  tone = "light",
  children,
}: {
  href: string;
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center rounded-control px-6 font-display font-medium transition-colors ${tones[tone]}`}
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="underline decoration-1 underline-offset-4 hover:decoration-2">
      {children}
    </a>
  );
}

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="wrap grid items-end gap-x-12 gap-y-8 pt-12 pb-14 md:pt-20 md:pb-20 lg:grid-cols-12">
      <h1 className="text-display lg:col-span-7">{title}</h1>
      <p className="max-w-xl text-xl leading-snug text-soft-dark lg:col-span-5 xl:col-span-4 xl:col-start-9">
        {children}
      </p>
    </header>
  );
}
