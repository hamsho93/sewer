import { CameraDocs } from "@/components/camera-docs";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { HowWeWork } from "@/components/how-we-work";
import { InsurancePanel } from "@/components/insurance-panel";
import { PipeRail } from "@/components/pipe-rail";
import { References } from "@/components/references";
import { ServicesGrid } from "@/components/services-grid";
import { StickyMobileCta } from "@/components/sticky-mobile-cta";
import { StructuredData } from "@/components/structured-data";
import { TrustBar } from "@/components/trust-bar";

export default function Home() {
  return (
    <>
      <StructuredData />
      <PipeRail />
      <Hero />
      <TrustBar />
      <InsurancePanel />
      <ServicesGrid />
      <HowWeWork />
      <CameraDocs />
      <References />
      <ContactSection />
      <StickyMobileCta />
    </>
  );
}
