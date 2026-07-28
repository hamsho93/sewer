import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

// Flat, print-like buttons: solid ink-adjacent colour or a hairline outline.
// No gradients or drop shadows — the accent colour and weight do the work.
const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 text-[0.9375rem] font-semibold transition-colors duration-150 active:translate-y-px";

const buttonVariants = {
  primary: "bg-oxide-600 text-white hover:bg-oxide-700",
  outlineOnDark:
    "border border-white/30 text-white hover:border-white/70 hover:bg-white/5",
  outlineOnLight:
    "border border-ink-900/25 text-ink-900 hover:border-ink-900/60 hover:bg-ink-900/[0.03]",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  href = "",
  ...props
}: { variant?: ButtonVariant } & ComponentProps<"a">) {
  const classes = buttonClass(variant, className);
  // `tel:` and `mailto:` targets stay plain anchors; routes and hashes go
  // through next/link so navigation from /thank-you is client-side.
  if (href.startsWith("/")) {
    return <Link href={href} className={classes} {...props} />;
  }
  return <a href={href} className={classes} {...props} />;
}

/**
 * Section wrapper.
 *
 * Light sections are transparent — the warm paper of the page body runs
 * through them uninterrupted, and they separate by whitespace alone. The dark
 * tone is a full-bleed ink band with crisp edges, the way a magazine runs a
 * dark spread: no gradient dissolves, just a clean cut against the paper.
 */
export function Section({
  id,
  tone = "light",
  className = "",
  children,
}: {
  id?: string;
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
}) {
  const isDark = tone === "dark";
  return (
    <section
      id={id}
      className={`${
        isDark
          ? "bg-ink-900 py-20 text-paper sm:py-24 lg:py-28"
          : "py-16 sm:py-20 lg:py-24"
      } ${className}`}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`spec-label text-oxide-600 ${className}`}>{children}</p>;
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-pretty text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.01em] sm:text-[2.625rem] lg:text-[3rem] ${className}`}
    >
      {children}
    </h2>
  );
}
