import { trustBar } from "@/content/site";
import { Container } from "@/components/ui";

/**
 * Trust signals restated immediately below the hero, set like a letterhead
 * credentials line: monospace caps between two hairline rules, no icons.
 */
export function TrustBar() {
  return (
    <div className="border-y border-ink-900/15">
      <Container className="py-5">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {trustBar.map((item) => (
            <li key={item.label} className="spec-label text-ink-600">
              {item.label}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
