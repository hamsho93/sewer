/**
 * Placeholder wordmark, drawn in code so it stays sharp at any size and uses
 * the site's own typeface. Replace with the client's real logo files.
 * The mark is a pipe cross-section, which doubles as a camera aperture.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 shrink-0"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="13.2" strokeWidth="2.2" />
        <circle cx="16" cy="16" r="7.6" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="2.4" fill="currentColor" stroke="none" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.1875rem] font-semibold tracking-tight">
          Mainline
        </span>
        <span className="spec-label text-[0.625rem] opacity-65">
          Sewer &amp; Drain
        </span>
      </span>
    </span>
  );
}
