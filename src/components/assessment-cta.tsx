"use client";

import Link from "next/link";
import { contactHref, cta } from "@/content/site";
import { requestIntent } from "@/lib/intent";
import { buttonClass, type ButtonVariant } from "@/components/ui";

/**
 * Secondary CTA. Jumps to the contact form and preselects "Book an assessment"
 * on its first step, so the deep link never lands on a blank choice.
 */
export function AssessmentCta({
  variant = "outlineOnDark",
  className = "",
}: {
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link
      href={contactHref}
      onClick={() => requestIntent("assessment")}
      className={buttonClass(variant, className)}
    >
      {cta.secondary}
    </Link>
  );
}
