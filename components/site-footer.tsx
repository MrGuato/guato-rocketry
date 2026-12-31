import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { Logo } from "./logo";
import { TextLink } from "./ui";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule-dark bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo />
          <p className="mt-6 max-w-md text-soft-dark">
            A personal hobby project, built on my own time. It isn&apos;t connected to or endorsed by any employer.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-1">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/checklist" className="inline-block py-1.5 underline-offset-4 hover:underline">
                Launch checklist
              </Link>
            </li>
            <li>
              <a href={site.github} className="inline-block py-1.5 underline-offset-4 hover:underline">
                GitHub
              </a>
            </li>
          </ul>
        </nav>
        <p className="text-soft-dark md:col-span-3">
          If you want to try this, start with the{" "}
          <TextLink href={site.safetyCode}>NAR model rocket safety code</TextLink> and a local club.
        </p>
      </div>
    </footer>
  );
}
