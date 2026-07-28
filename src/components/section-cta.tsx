import { contactHref, cta } from "@/content/site";
import { ButtonLink } from "@/components/ui";

/**
 * Repeated conversion point for the end of a section, so a visitor can act at
 * whatever depth their interest peaks. The note doubles as a trust signal kept
 * next to the button rather than parked in its own section.
 */
export function SectionCta({
  note,
  tone = "light",
}: {
  note: string;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    // No rule above it. A full-width hairline at the foot of every section read
    // as closing a box; space alone is enough separation here.
    <div className="mt-14 flex flex-col items-start gap-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
      <p className={`spec-label ${isDark ? "text-white/60" : "text-ink-600"}`}>
        {note}
      </p>
      <ButtonLink href={contactHref} className="w-full shrink-0 sm:w-auto">
        {cta.primary}
      </ButtonLink>
    </div>
  );
}
