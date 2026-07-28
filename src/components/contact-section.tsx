import { contact, site } from "@/content/site";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icons";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";

export function ContactSection() {
  return (
    <Section id="contact">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Eyebrow>{contact.eyebrow}</Eyebrow>
            <SectionHeading className="mt-4">{contact.heading}</SectionHeading>
            <p className="mt-6 text-pretty text-[1.0625rem] leading-relaxed text-ink-700">
              {contact.body}
            </p>

            {/* Proof kept beside the form, where vendor hesitation peaks. */}
            <p className="spec-label mt-8 border-l-2 border-oxide-600 pl-4 text-ink-700">
              {contact.proofLine}
            </p>

            <div className="mt-8 border-t border-ink-900/10 pt-6">
              <h3 className="spec-label text-ink-600">Or reach us directly</h3>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <a
                    href={site.phone.href}
                    className="flex items-center gap-2.5 text-base font-semibold text-ink-900 transition-colors hover:text-oxide-600"
                  >
                    <Icon name="phone" className="h-4 w-4 text-oxide-600" />
                    {site.phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2.5 text-[0.9375rem] text-ink-700 transition-colors hover:text-oxide-600"
                  >
                    <Icon name="mail" className="h-4 w-4 text-oxide-600" />
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
