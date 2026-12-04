import Hero from "./Hero";
import HireExperience from "./HireExperience";
import { EngagementModels, Comparison } from "./Sections";
import ProcessTimeline from "../components/services/ProcessTimeline";
import FaqSection from "../components/services/FaqSection";
import Testimonials from "../components/home/Testimonials";
import { hireSteps, faqData } from "../../data/hire";
import "../../styles/hire.css";
import JsonLd from "../components/JsonLd";
import { pageMeta, pages, breadcrumbSchema, serviceSchema } from "../../data/seo";

export const metadata = pageMeta(pages.hire);

export default function HirePage() {
  return (
    <main className="svc-page">
      <JsonLd data={breadcrumbSchema([["Hire Talent", "/hire"]])} />
      <JsonLd data={serviceSchema("Staff augmentation", pages.hire)} />
      <Hero />
      <HireExperience>
        <EngagementModels />
        <ProcessTimeline
          eyebrowLabel="How it works"
          title="Four steps to"
          accent="a bigger team."
          intro="Simple on purpose. You meet the person and see the terms in writing before you commit."
          steps={hireSteps}
        />
        <Comparison />
        <Testimonials />
        <FaqSection
          eyebrowLabel="FAQ"
          title="Hiring questions."
          intro="Anything not covered here, put it in the form and we will answer it directly."
          faqData={faqData}
        />
      </HireExperience>
    </main>
  );
}
