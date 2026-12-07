import { HeroSection } from "@/components/hero/HeroSection";
import { DivisionsShowcase } from "@/components/sections/DivisionsShowcase";
import {
  CompanyIntroSection,
  FeaturedProjectsSection,
  IndustriesSection,
  InnovationShowcaseSection,
  InsightsPreviewSection,
  SolutionsPreviewSection,
  WhyOpenFieldSection,
} from "@/components/sections/HomepageRemainingSections";
import { PartnersCollaboratorsSection } from "@/components/sections/PartnersCollaboratorsSection";
import { WorkflowInteractive } from "@/components/sections/WorkflowInteractive";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Open Field Technologies | Technology Without Boundaries.",
  description:
    "Open Field Technologies is an internationally oriented technology engineering, AI, digital solutions, cybersecurity, R&D, and technology education company headquartered in Rwanda.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <DivisionsShowcase />
      <SolutionsPreviewSection />
      <InnovationShowcaseSection />
      <IndustriesSection />
      <WhyOpenFieldSection />
      <WorkflowInteractive />
      <FeaturedProjectsSection />
      <InsightsPreviewSection />
      <PartnersCollaboratorsSection />
    </>
  );
}
