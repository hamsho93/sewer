import { howWeWork } from "@/content/site";
import { SectionCta } from "@/components/section-cta";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";

export function HowWeWork() {
  return (
    <Section id="how-we-work">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>How We Work With Buildings</Eyebrow>
          <SectionHeading className="mt-4">{howWeWork.heading}</SectionHeading>
          <p className="mt-6 text-pretty text-[1.0625rem] leading-relaxed text-ink-700">
            {howWeWork.intro}
          </p>
        </div>

        {/* Same hairline-and-serif treatment as the services index, minus the
            numbers — these are standing commitments, not a sequence. */}
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
          {howWeWork.points.map((point) => (
            <li key={point.title} className="border-t border-ink-900/15 pt-5">
              <h3 className="font-display text-[1.1875rem] font-semibold leading-snug tracking-tight text-ink-900">
                {point.title}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-600">
                {point.body}
              </p>
            </li>
          ))}
        </ul>

        <SectionCta note="One point of contact for your whole portfolio" />
      </Container>
    </Section>
  );
}
