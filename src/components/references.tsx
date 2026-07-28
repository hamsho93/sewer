import { references } from "@/content/site";
import { SectionCta } from "@/components/section-cta";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";

/* Fallback when there are no quotes yet. Set as a run of text divided by rules
   rather than a row of pills, so it reads as one statement about who we serve. */
function BuildingTypes() {
  return (
    <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
      {references.buildingTypes.map((type) => (
        <li
          key={type}
          className="border-l border-ink-900/20 pl-5 text-[0.9375rem] font-medium text-ink-800 first:border-l-0 first:pl-0"
        >
          {type}
        </li>
      ))}
    </ul>
  );
}

export function References() {
  const hasQuotes = references.quotes.length > 0;

  return (
    <Section id="references">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>References</Eyebrow>
          <SectionHeading className="mt-4">{references.heading}</SectionHeading>
        </div>

        {hasQuotes ? (
          <>
            {/* Pull-quote treatment: the serif italic does the framing that
                card borders used to, with a mono attribution underneath. */}
            <ul className="mt-12 grid gap-x-12 gap-y-10 lg:mt-16 lg:grid-cols-3">
              {references.quotes.map((reference) => (
                <li
                  key={reference.attribution}
                  className="flex flex-col border-t border-ink-900/15 pt-6"
                >
                  <blockquote className="flex-1 font-display text-pretty text-[1.25rem] italic leading-snug text-ink-800">
                    &ldquo;{reference.quote}&rdquo;
                  </blockquote>
                  <p className="spec-label mt-5 text-ink-600">
                    {reference.attribution}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-500">
              Attributions are by role and building type. Named references
              available on request.
            </p>
          </>
        ) : (
          <BuildingTypes />
        )}

        <SectionCta note="Co-ops · Condos · Managed portfolios" />
      </Container>
    </Section>
  );
}
