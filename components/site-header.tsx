"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/site";
import { Logo } from "./logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="bg-ink text-paper">
      <div className="wrap flex min-h-20 flex-wrap items-center justify-between md:min-h-24 md:flex-nowrap">
        <Link href="/" onClick={() => setOpen(false)} className="py-2">
          <Logo />
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
          className="min-h-11 rounded-control border border-rule-dark px-4 font-display font-medium md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-navigation"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} w-full pb-6 md:block md:w-auto md:pb-0`}
        >
          <ul className="flex flex-col md:flex-row md:gap-9">
            {navigation.map(({ href, label }) => (
              <li key={href} className="border-t border-rule-dark md:border-0">
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent(href) ? "page" : undefined}
                  className="block py-3.5 text-lg underline-offset-8 decoration-celeste decoration-2 hover:underline aria-[current=page]:underline md:py-2 md:text-base"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
