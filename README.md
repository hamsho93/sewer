# Mainline Sewer & Drain — Landing Page

A single-page B2B landing site for a NYC sewer and drain contractor, aimed at
property managers and co-op/condo boards. Built with Next.js (App Router),
TypeScript, and Tailwind CSS, and deployed on AWS Amplify Hosting.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Other commands:

```bash
npm run build        # production build
npm start            # serve the production build
npx eslint .         # lint
npx tsc --noEmit     # type-check
```

## Routes

There are only three, and that is deliberate:

| Route | What it is |
| --- | --- |
| `/` | The landing page, prerendered as static HTML |
| `/thank-you` | Form success page (a real URL, so conversions are trackable later) |
| `/api/contact` | Server-side form handler |

## How the contact form works

The form is two steps: step 1 is a one-tap question about what the visitor
needs, step 2 collects their details. It posts JSON to `/api/contact`, which
validates the submission, checks a honeypot field, and forwards it to
[FormSubmit](https://formsubmit.co) for email delivery. FormSubmit is free and
needs no account or API key.

Delivery lives behind one file (`src/app/api/contact/route.ts`), so swapping in
Amazon SES, Resend, or a CRM later means changing that file and nothing else.

### Configuration

One environment variable:

```bash
# .env.local for development, Amplify environment variables for deployment
CONTACT_TO_EMAIL=office@example.com
```

**If `CONTACT_TO_EMAIL` is not set, the form still returns success and the
submission is written to the server logs instead of being emailed.** That keeps
local development friction-free, but it also means a misconfigured production
environment would silently swallow leads — so verify delivery after deploying.

### One-time FormSubmit activation — do this before announcing the site

FormSubmit will not send anything until the recipient address is confirmed:

1. Deploy with `CONTACT_TO_EMAIL` set.
2. Submit the form once yourself on the live site. **Expect it to fail** with
   "Something went wrong sending your request" — that is correct behavior at
   this stage, not a bug.
3. FormSubmit emails an activation link to `CONTACT_TO_EMAIL`. Click it.
4. Submit once more and confirm the email actually arrives.

The route treats an unactivated form as a hard failure and returns a 502, so the
visitor is told to call or email instead. This is deliberate: FormSubmit answers
with HTTP 200 and `success: "false"` when it refuses to send, so a route that
only checked the status code would tell visitors their request went through
while silently discarding it. Failing visibly keeps the lead recoverable — but
it also means step 2 must be done by you and not by a real customer.

The route also sends a `Referer` header on the upstream call, which FormSubmit
requires; without it the request is rejected outright.

## Deploying to Amplify

1. Push this repository to GitHub, then connect it in the Amplify console.
2. Amplify detects `amplify.yml` and builds with Amplify Hosting compute
   (`WEB_COMPUTE`), which is required for the API route to run. Confirm the
   platform shows as compute and not Classic.
3. Set `CONTACT_TO_EMAIL` under App settings → Environment variables, then
   redeploy — environment variables are read at build and runtime, so a branch
   deployed before the variable existed will still log instead of email.
4. Activate FormSubmit (see above) and confirm a test submission arrives.
5. Add the custom domain, confirm HTTPS, and update `site.url` in
   `src/content/site.ts` so canonical and share URLs point at it.

The Node.js version is pinned to 20 by `nvm use` in `amplify.yml` rather than
set in the console, so the build is reproducible from the repository. Amplify
Hosting currently supports Node.js 20, 22, and 24 — it no longer supports 18 or
older — so bumping means editing that one line.

### Why Next.js 15 and not 16

**Next.js is pinned to 15.x on purpose.** Amplify Hosting's managed SSR support
covers Next.js 12 through 15 only; version 16 is not supported yet. Upgrading
before AWS ships support would break the deployment. Both `next` and
`eslint-config-next` are pinned to exact versions to prevent an accidental
major bump.

## Before this goes live

Everything in this list is a placeholder. The insurance and compliance claims
matter most: this audience vets vendors on exactly those strings, and publishing
an unverified limit or endorsement is a real liability.

All of it lives in one file, `src/content/site.ts`, and is also enumerated in
the `pendingConfirmation` array at the top of that file.

- [ ] **Phone number** — currently a non-working `(212) 555-0140` placeholder
- [ ] **Email address** — currently `office@mainlinesewerdrain.com`
- [ ] **Domain** — `site.url` drives canonical URLs and social share metadata
- [ ] **Insurance limits and endorsement wording** — the `$2M general liability`,
      contractors pollution coverage, additional insured, waiver of subrogation,
      and primary & non-contributory claims in `insurance`, `hero.trustStrip`,
      `contact.proofLine`, and `footer.complianceLine`
- [ ] **"Same-day COI turnaround"** — confirm the business can actually honor
      this before promising it; it appears in five places
- [ ] **References** — `references.quotes` contains placeholder testimonials.
      Replace them with real references *and written permission to publish*, or
      empty the array: the section then falls back to a building-types strip,
      which is much better than proof that reads as invented.
- [ ] **Buildings-served figure** — the design called for a "Buildings Served:
      N" stat. It currently reads "Co-ops, Condos & Rentals" instead, because a
      fabricated number is worse than none. Swap in a real count if the client
      has one they are happy to publish.
- [ ] **Photography and footage** — `public/images/camera-inspection.webp` (the
      video poster) and `public/video/pipe-crawl.*` are AI-generated
      placeholders and should be replaced with real inspection footage from the
      client's camera. See [`assets/prompts/`](assets/prompts/) for the prompts
      and replacement notes. `public/images/hero-street.webp` is the van photo
      that used to head the page; it is no longer referenced anywhere and can be
      deleted, or reused further down the page if the client has a real one.
- [ ] **Drawing accuracy** — the hero schematic is drawn to be credible, not to
      scale (it says `SCALE: NTS`). Have the client confirm the annotations
      match how they describe a lateral to a board.
- [ ] **Logo** — `src/components/logo.tsx` is a typographic placeholder drawn in
      code. Replace with the real logo files.
- [ ] **Privacy policy** — the form collects personal data. A privacy page was
      left out to keep the route count at three; add one if the client's
      counsel wants it, and link it from the footer.

## Project layout

```
src/
  app/
    layout.tsx           # fonts, metadata, header/footer shell
    page.tsx             # the landing page, composed of section components
    globals.css          # design tokens (Tailwind v4 @theme) and base styles
    icon.svg             # favicon
    thank-you/page.tsx
    api/contact/route.ts # form validation, honeypot, delivery
  components/            # one file per section, plus shared UI primitives
    hero-schematic.tsx   # inline SVG section drawing that heads the page
    pipe-rail.tsx        # scroll progress rail (desktop)
  content/site.ts        # ALL copy lives here
  lib/
    contact-schema.ts    # form fields and validation, shared client + server
    intent.ts            # lets any CTA preselect the form's first step
public/
  images/                # og image and video poster
  video/                 # inspection footage loop (webm + mp4)
assets/prompts/          # image generation prompts, for regeneration or reshoots
```

Copy is centralized in `src/content/site.ts` so the client can review and revise
wording without touching component code.

## Design and implementation notes

- **Dependencies**: Next.js, React, and Tailwind. Nothing else at runtime — no
  form library, icon library, animation library, or CMS. Icons are inline SVG
  (`src/components/icons.tsx`).
- **Palette**: warm paper (`paper`) and warm near-black (`ink`) with a single
  oxide-red accent (`oxide`). `ink-600` on paper is 7.3:1 and `oxide-600` on
  paper is 5.0:1, both clearing WCAG AA; `oxide-300` is the on-dark variant.
  Tokens are defined in `globals.css`.
- **Type**: Fraunces for display (headings, pull quotes), Instrument Sans for
  body, IBM Plex Mono for the small uppercase spec labels and the drawing
  annotations (the `spec-label` utility).
- **Conversion design**: one dominant CTA ("Request a Quote") repeated at the
  end of every major section, each paired with a trust signal rather than
  standing alone; a sticky mobile CTA bar that hides itself while the hero or
  the form is on screen; and a two-step form with a visible step indicator.
- **Performance**: the page is fully static and the hero requests no image at
  all — it is an inline SVG section drawing
  (`src/components/hero-schematic.tsx`), so the LCP element is the headline
  text. The inspection video below the fold is deferred until after
  `window.load` and only then armed by an `IntersectionObserver`, so it never
  competes with first paint. Only the header, the form, the sticky CTA, the
  assessment CTA, the video, and the scroll rail ship JavaScript.
- **Scroll rail**: `src/components/pipe-rail.tsx` draws the page as a run of
  pipe with a camera head descending it. It is desktop-only (`xl` and up, where
  the page gutter is wider than the rail), reads layout only on mount and
  resize, and writes one CSS custom property per frame from a
  `requestAnimationFrame` callback. Its two ambient animations are opt-in via
  `prefers-reduced-motion: no-preference`; the rail itself is scroll-driven and
  keeps working when they are off.
- **Accessibility**: every field has a visible label (never placeholder-only),
  errors are wired up with `aria-invalid` and `aria-describedby`, tap targets
  are at least 44px, focus is visible throughout, and the mobile menu closes on
  Escape.
