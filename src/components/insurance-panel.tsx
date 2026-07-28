import { contactHref, cta, insurance } from "@/content/site";
import { Icon } from "@/components/icons";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";

export function InsurancePanel() {
  return (
    <Section id="insurance">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow>Insurance &amp; Compliance</Eyebrow>
            <SectionHeading className="mt-4">
              {insurance.heading}
            </SectionHeading>
            <p className="mt-6 text-pretty text-[1.0625rem] leading-relaxed text-ink-700">
              {insurance.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={contactHref} className="w-full sm:w-auto">
                {cta.primary}
              </ButtonLink>
              <p className="text-sm text-ink-600">
                Send your requirements — we will match the wording.
              </p>
            </div>
          </div>

              {/* Unboxed: a single oxide rule carries the grouping that a tinted
                  panel used to, without adding another rectangle to the page. */}
              <div className="border-l-2 border-oxide-600/40 pl-6 sm:pl-8">
                <p className="spec-label text-ink-600">What we carry</p>
                <ul className="mt-5 flex flex-col gap-4">
                  {insurance.checklist.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Icon
                        name="check"
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-oxide-600"
                      />
                      <span className="text-[0.9375rem] font-medium leading-snug text-ink-800">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
        </div>
      </Container>
    </Section>
  );
}
