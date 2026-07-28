import type { Metadata } from "next";
import { contact, site, thankYou } from "@/content/site";
import { Icon } from "@/components/icons";
import { ButtonLink, Container, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: `Request received — ${site.name}`,
  description: thankYou.body,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <Section className="min-h-[60vh]">
      <Container>
        <div className="mx-auto max-w-xl text-center">
              <Icon
                name="check"
                className="mx-auto h-12 w-12 text-oxide-600"
              />
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.01em] text-ink-900 sm:text-[2.75rem]">
            {thankYou.heading}
          </h1>
          <p className="mt-5 text-pretty text-[1.0625rem] leading-relaxed text-ink-700">
            {thankYou.body}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <ButtonLink
              href={site.phone.href}
              variant="outlineOnLight"
              className="w-full sm:w-auto"
            >
              <Icon name="phone" className="h-4 w-4" />
              {site.phone.display}
            </ButtonLink>
            <ButtonLink
              href={`mailto:${site.email}`}
              variant="outlineOnLight"
              className="w-full sm:w-auto"
            >
              <Icon name="mail" className="h-4 w-4" />
              {site.email}
            </ButtonLink>
          </div>

          <p className="spec-label mt-10 border-t border-ink-900/10 pt-6 text-ink-600">
            {contact.proofLine}
          </p>
        </div>
      </Container>
    </Section>
  );
}
