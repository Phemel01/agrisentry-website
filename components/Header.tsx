"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { IconClose, IconMenu } from "./Icons";
import { mainNav, moreNav } from "./nav";

export function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the menu and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname.replace(/\/?$/, "/").startsWith(href.split("#")[0]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-field/95 backdrop-blur supports-[backdrop-filter]:bg-field/85">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="rounded-md no-underline" aria-label="AgriSentry home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="rounded-full px-3.5 py-2 text-[0.98rem] font-medium text-ink no-underline hover:bg-sage hover:text-forest aria-[current=page]:bg-sage aria-[current=page]:text-forest"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/partner/"
            className="hidden min-h-11 items-center rounded-full bg-sentry px-5 py-2.5 text-[0.98rem] font-semibold text-white no-underline hover:bg-sentry-dark hover:text-white sm:inline-flex"
          >
            Partner with us
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-forest lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="border-t border-line bg-field lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap py-5">
          <ul className="grid gap-1">
            {[...mainNav, ...moreNav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="block rounded-xl px-3 py-3 text-[1.1rem] font-medium text-forest no-underline hover:bg-sage aria-[current=page]:bg-sage"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link
              href="/partner/#organisations"
              className="flex min-h-12 items-center justify-center rounded-full bg-sentry px-5 font-semibold text-white no-underline hover:text-white"
            >
              Partner with us
            </Link>
            <Link
              href="/partner/#farmers"
              className="flex min-h-12 items-center justify-center rounded-full border-2 border-forest px-5 font-semibold text-forest no-underline"
            >
              Join a pilot
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
