import Hero from "./Hero";
import HireExperience from "./HireExperience";
import RevealMotion from "../components/RevealMotion";
import { AtAGlance, SmallJobs, WaysToHire, HowItWorks, AskUs } from "./Sections";
import ClientLogos from "../components/home/ClientLogos";
import Reviews from "../components/shared/Reviews";
import FaqSection from "../components/services/FaqSection";
import JsonLd from "../components/JsonLd";
import { roleGroups } from "../../data/hire";
import { faqData } from "../../data/hireContent";
import { pageMeta, pages, breadcrumbSchema, hireSchema } from "../../data/seo";
import "../../styles/hire.css";

export const metadata = pageMeta(pages.hire);

export default function HirePage() {
  return (
    <main className="svc-page hire-page">
      <JsonLd data={breadcrumbSchema([["Hire Talent", "/hire"]])} />
      <JsonLd data={hireSchema(pages.hire, roleGroups)} />
      <RevealMotion />
      <Hero />
      <ClientLogos />
      <AtAGlance />
      <HireExperience>
        <SmallJobs />
        <WaysToHire />
        <HowItWorks />
        <Reviews />
        <FaqSection
          eyebrowLabel="FAQ"
          title="Questions about hiring"
          intro="If yours is not here, put it in the form and we will answer it directly."
          faqData={faqData}
        >
          <AskUs />
        </FaqSection>
      </HireExperience>
    </main>
  );
}
