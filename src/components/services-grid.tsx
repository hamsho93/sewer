import { services } from "@/content/site";
import { SectionCta } from "@/components/section-cta";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";

export function ServicesGrid() {
  return (
    <Section id="services">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Services</Eyebrow>
          <SectionHeading className="mt-4">{services.heading}</SectionHeading>
        </div>

        {/* An indexed list rather than an icon grid: each entry opens with a
            monospace figure number, like line items on a scope of work. */}
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-12">
          {services.items.map((service, index) => (
            <li key={service.title} className="border-t border-ink-900/15 pt-5">
              <p className="spec-label text-oxide-600">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-[1.3125rem] font-semibold tracking-tight text-ink-900">
                {service.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">
                {service.body}
              </p>
            </li>
          ))}
        </ul>

        <SectionCta note="Licensed & fully insured · All five boroughs" />
      </Container>
    </Section>
  );
}
