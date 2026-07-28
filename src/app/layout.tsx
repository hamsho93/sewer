import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import { site } from "@/content/site";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

// Display serif. The optical-size axis keeps small serif text (pull quotes)
// sturdier while large headlines get the fine high-contrast cut.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = `${site.name} — Sewer & Drain Contractor for NYC Buildings`;
const description =
  "Fully insured, COI-ready sewer and drain contractor for NYC co-ops, condos, and property managers. Camera-documented work across all five boroughs.";

const shareImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name} service van outside a New York City apartment building.`,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "NYC co-op sewer contractor",
    "commercial drain cleaning property managers NYC",
    "condo sewer line cleaning New York",
    "hydro jetting NYC buildings",
    "sewer camera inspection NYC",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title,
    description,
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1c1a17",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrumentSans.variable} ${plexMono.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
