import Hero from "./Hero";
import HireExperience from "./HireExperience";
import { EngagementModels, Comparison } from "./Sections";
import ProcessTimeline from "../components/services/ProcessTimeline";
import FaqSection from "../components/services/FaqSection";
import Testimonials from "../components/home/Testimonials";
import { hireSteps, faqData } from "../../data/hire";
import "../../styles/hire.css";

const title = "Hire Dedicated Developers & AI Engineers | Sitechs";
const description =
  "Staff augmentation from Sitechs: add AI automation engineers, Next.js developers, UI/UX designers and Chrome extension developers to your team.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "https://sitechs.co/hire" },
  openGraph: { title, description, url: "https://sitechs.co/hire", siteName: "Sitechs", type: "website" },
};

export default function HirePage() {
  return (
    <main className="svc-page">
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
