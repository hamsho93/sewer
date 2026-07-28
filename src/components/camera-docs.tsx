import { cameraDocs } from "@/content/site";
import { Icon } from "@/components/icons";
import { PipeFootage } from "@/components/pipe-footage";
import { SectionCta } from "@/components/section-cta";
import { Container, Section, SectionHeading } from "@/components/ui";

/**
 * The report is rendered in markup rather than shipped as a picture so the text
 * stays crisp and truthful. It is labelled as a sample until a redacted page
 * from a real inspection is available.
 */
function SampleReport() {
  const rows = [
    { term: "Building", detail: "412 7th Ave, Brooklyn" },
    { term: "Line", detail: '4" cast iron building lateral' },
    { term: "Findings", detail: "Heavy scale 18–24 ft · root intrusion at 31 ft" },
    { term: "Recommendation", detail: "Hydro jet, then re-inspect on camera" },
  ];

  return (
    <figure className="card-on-dark relative -mt-12 ml-auto w-[88%] max-w-sm rounded-lg p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="spec-label text-ink-600">Inspection Report</p>
        <span className="spec-label rounded-full bg-ink-900/[0.07] px-2 py-0.5 text-[0.625rem] text-ink-700">
          Sample
        </span>
      </div>
      <dl className="mt-4 flex flex-col gap-3 border-t border-ink-900/10 pt-4">
        {rows.map((row) => (
          <div key={row.term}>
            <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-500">
              {row.term}
            </dt>
            <dd className="mt-0.5 text-[0.8125rem] leading-snug text-ink-800">
              {row.detail}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function CameraDocs() {
  return (
    <Section id="documentation" tone="dark">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="spec-label text-oxide-300">{cameraDocs.eyebrow}</p>
            <SectionHeading className="mt-4 text-paper">
              {cameraDocs.heading}
            </SectionHeading>
            <p className="mt-6 text-pretty text-[1.0625rem] leading-relaxed text-white/75">
              {cameraDocs.body}
            </p>
            <ul className="mt-8 flex flex-col gap-3.5">
              {cameraDocs.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <Icon
                        name="check"
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-oxide-300"
                      />
                      <span className="text-[0.9375rem] leading-snug text-white/85">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Footage framed like a plate in a report, with the sample report
              lapping its bottom edge — the one overlapping element on the page. */}
          <div>
            <div className="relative overflow-hidden rounded-lg border border-white/15">
              <PipeFootage className="block w-full object-cover" />
              {/* Sits at the top of the frame like a camera overlay, and
                  clear of the report card that laps the bottom edge. */}
              <p className="spec-label absolute left-0 right-0 top-0 bg-gradient-to-b from-ink-950/85 to-transparent px-4 pb-8 pt-3 text-[0.625rem] text-white/80">
                Cam 01 · 31.4 ft · 4&quot; cast iron
              </p>
            </div>
            <SampleReport />
          </div>
        </div>

        <SectionCta
          tone="dark"
          note="Video footage & written report on every job"
        />
      </Container>
    </Section>
  );
}
