import Link from "next/link";
import { footer, nav, site } from "@/content/site";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="bg-ink-950 text-paper">
      {/* Extra bottom padding on small screens clears the sticky mobile CTA. */}
      <Container className="pt-16 pb-28 sm:pt-20 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="text-white" />
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-white/65">
              {footer.blurb}
            </p>
          </div>

          <div>
            <h2 className="spec-label text-white/50">Contact</h2>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={site.phone.href}
                  className="flex items-center gap-2.5 text-[0.9375rem] font-semibold text-white transition-colors hover:text-oxide-300"
                >
                  <Icon name="phone" className="h-4 w-4 text-oxide-300" />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 text-[0.9375rem] text-white/75 transition-colors hover:text-oxide-300"
                >
                  <Icon name="mail" className="h-4 w-4 text-oxide-300" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[0.9375rem] text-white/75">
                <Icon
                  name="map"
                  className="mt-0.5 h-4 w-4 shrink-0 text-oxide-300"
                />
                <span>
                  {site.serviceArea}
                  <span className="mt-1 block text-[0.8125rem] text-white/60">
                    {site.boroughs.join(" · ")}
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="spec-label text-white/50">Site</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9375rem] text-white/75 transition-colors hover:text-oxide-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="spec-label text-oxide-300">{footer.complianceLine}</p>
          <p className="text-[0.8125rem] text-white/60">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
