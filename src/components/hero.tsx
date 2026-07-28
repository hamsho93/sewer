import { contactHref, cta, hero } from "@/content/site";
import { AssessmentCta } from "@/components/assessment-cta";
import { HeroSchematic } from "@/components/hero-schematic";
import { Icon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";

/**
 * Editorial hero: oversized serif headline on the paper itself, paired with a
 * section drawing of the line we work on. The type carries the first
 * impression; the drawing establishes that we know the plumbing before a
 * visitor has read a word of the copy.
 */
export function Hero() {
  return (
    <section id="top">
      <Container className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <p className="spec-label text-oxide-600">{hero.eyebrow}</p>

            <h1 className="mt-6 font-display text-balance text-[2.375rem] font-semibold leading-[1.06] tracking-[-0.015em] text-ink-900 sm:text-[3rem] lg:text-[3.5rem]">
              {hero.heading}
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-[1.0625rem] leading-relaxed text-ink-700 sm:text-lg">
              {hero.subhead}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={contactHref} className="w-full sm:w-auto">
                {cta.primary}
              </ButtonLink>
              <AssessmentCta
                variant="outlineOnLight"
                className="w-full sm:w-auto"
              />
            </div>

            {/* Trust signals sit directly under the CTA, where hesitation peaks. */}
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-ink-900/15 pt-6">
              {hero.trustStrip.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink-700"
                >
                  <Icon
                    name="check"
                    className="h-3.5 w-3.5 shrink-0 text-oxide-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <figure>
            <div className="relative overflow-hidden rounded-lg border border-ink-900/15">
              <div aria-hidden="true" className="grid-blueprint" />
              <HeroSchematic className="relative block w-full" />
            </div>
            <figcaption className="spec-label mt-3 text-ink-500">
              Fig. 01 — Building lateral, section view
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
