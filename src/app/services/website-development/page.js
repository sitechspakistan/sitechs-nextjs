import Hero from "./Hero";
import TechStackSection from "./TechStackSection";
import Marquee from "../../components/services/Marquee";
import ProblemSection from "../../components/services/ProblemSection";
import IncludedSection from "../../components/services/IncludedSection";
import ProcessTimeline from "../../components/services/ProcessTimeline";
import WorkSection from "../../components/services/WorkSection";
import PackagesPricing from "../../components/services/PackagesPricing";
import FaqSection from "../../components/services/FaqSection";
import NextServiceCards from "../../components/services/NextServiceCards";
import Reviews from "../../components/shared/Reviews";
import CtaBand from "../../components/services/CtaBand";
import {
  strip,
  problemStats,
  problems,
  included,
  phases,
  work,
  packages,
  addon,
  faqData,
  nextUp,
} from "../../../data/services/websiteDevelopment";
import JsonLd from "../../components/JsonLd";
import { pageMeta, pages, breadcrumbSchema, serviceSchema } from "../../../data/seo";

export const metadata = pageMeta(pages.websiteDevelopment);

export default function WebsiteDevelopmentPage() {
  return (
    <main className="svc-page">
      <JsonLd data={breadcrumbSchema([["Services", "/services"], ["Website Development", "/services/website-development"]])} />
      <JsonLd data={serviceSchema("Website development", pages.websiteDevelopment, packages)} />
      <Hero />
      <Marquee items={strip} />
      <ProblemSection
        eyebrowLabel="Why the build matters"
        title="A design is a promise."
        accentSubhead="The build is whether you keep it."
        body="Good designs die in the build: a four-second hero, a CMS nobody can use, a plugin stack that breaks on update. Fixing that later costs more than building it right once."
        stats={problemStats}
        leftLabel="What we inherit"
        rightLabel="What we build instead"
        rows={problems}
      />
      <IncludedSection
        eyebrowLabel="What's included"
        title="Shipped, measured, and yours to keep."
        intro="One engagement covers the build, the CMS, the integrations and the month after launch."
        items={included}
      />
      <TechStackSection />
      <ProcessTimeline
        eyebrowLabel="How the build runs"
        title="Five phases, four"
        accent="weeks."
        intro="You get a staging URL in week one and it never goes dark — every merge is visible the day it lands."
        steps={phases}
      />
      <WorkSection eyebrowLabel="Recent builds" title="Live, and still fast." items={work} />
      <PackagesPricing
        eyebrowLabel="Ways in"
        title="Fixed price before we start."
        intro="Scope agreed in writing, repository yours from day one. New scope is quoted, never invoiced quietly."
        packages={packages}
        addon={addon}
      />
      <Reviews lead="WordPress website" />
      <FaqSection
        eyebrowLabel="FAQ"
        title="Build questions."
        intro="Anything not covered here, ask on the call — we answer stack and hosting questions directly."
        faqData={faqData}
      />
      <NextServiceCards items={nextUp} />
      <CtaBand
        badgeText="Free, 30 minutes, no deck"
        title="Send us the site that is slow."
        body="We will run it live, show you what is costing you seconds, and tell you what we would fix first — rebuild or not."
        primaryLabel="Book a build review"
      />
    </main>
  );
}
