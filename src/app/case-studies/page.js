import Hero from "./Hero";
import FeaturedCase from "./FeaturedCase";
import BeforeAfterSection from "./BeforeAfterSection";
import ArchiveSection from "./ArchiveSection";
import Marquee from "../components/services/Marquee";
import Reviews from "../components/shared/Reviews";
import CtaBand from "../components/services/CtaBand";
import { strip } from "../../data/work";
import caseStudies from "../../data/caseStudies";
import JsonLd from "../components/JsonLd";
import { pageMeta, pages, breadcrumbSchema, collectionSchema } from "../../data/seo";

export const metadata = pageMeta(pages.caseStudies);

export default function WorkPage() {
  return (
    <main className="svc-page">
      <JsonLd data={breadcrumbSchema([["Case studies", "/case-studies"]])} />
      <JsonLd data={collectionSchema(pages.caseStudies, caseStudies.map((cs) => [cs.title, `/case-studies/${cs.slug}`]))} />
      <Hero />
      <Marquee items={strip} />
      <FeaturedCase />
      <BeforeAfterSection />
      <ArchiveSection />
      <Reviews />
      <CtaBand
        badgeText="Free, 30 minutes, no deck"
        title="Your project, next in this list."
        body="Tell us what is slow, ugly or manual. We will tell you what we would do first and what it costs."
        primaryLabel="Start a project"
        primaryHref="/start-a-project"
      />
    </main>
  );
}
