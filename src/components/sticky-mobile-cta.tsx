"use client";

import { useEffect, useState } from "react";
import { contactHref, cta, site } from "@/content/site";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";

/**
 * Persistent mobile conversion bar. Suppressed while the hero or the contact
 * form is on screen, so it never covers the CTAs it duplicates.
 */
export function StickyMobileCta() {
  const [blockedBy, setBlockedBy] = useState(new Set<string>());

  useEffect(() => {
    const ids = ["top", "contact"];
    const observer = new IntersectionObserver((entries) => {
      setBlockedBy((current) => {
        const next = new Set(current);
        for (const entry of entries) {
          if (entry.isIntersecting) next.add(entry.target.id);
          else next.delete(entry.target.id);
        }
        return next;
      });
    });

    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  if (blockedBy.size > 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-900/15 bg-paper/95 shadow-[0_-8px_24px_-12px_rgb(28_26_23_/_0.2)] backdrop-blur-sm lg:hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        <ButtonLink href={contactHref} className="flex-1">
          {cta.primary}
        </ButtonLink>
        <a
          href={site.phone.href}
          aria-label={`Call ${site.name} at ${site.phone.display}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ink-900/25 text-ink-900"
        >
          <Icon name="phone" className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
