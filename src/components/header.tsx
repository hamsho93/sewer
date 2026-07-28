"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { contactHref, cta, nav, site } from "@/content/site";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { ButtonLink, Container } from "@/components/ui";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-900/15 bg-paper/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link
            href="/#top"
            className="rounded-sm text-ink-900"
            aria-label={`${site.name} — back to top`}
          >
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9375rem] font-medium text-ink-700 transition-colors hover:text-oxide-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={site.phone.href}
              className="flex items-center gap-2 text-[0.9375rem] font-semibold text-ink-900 transition-colors hover:text-oxide-700"
            >
              <Icon name="phone" className="h-4 w-4" />
              {site.phone.display}
            </a>
            <ButtonLink href={contactHref}>{cta.primary}</ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md text-ink-900 transition-colors hover:bg-ink-900/5 lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b border-ink-900/15 bg-paper shadow-lg lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Main">
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center border-b border-ink-900/[0.07] text-base font-medium text-ink-800"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <ButtonLink href={contactHref} onClick={() => setOpen(false)}>
                {cta.primary}
              </ButtonLink>
              <a
                href={site.phone.href}
                className="flex min-h-11 items-center justify-center gap-2 text-[0.9375rem] font-semibold text-ink-800"
              >
                <Icon name="phone" className="h-4 w-4" />
                {site.phone.display}
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
