import Link from "next/link";
import Hero from "./Hero";
import FeaturedCase from "./FeaturedCase";
import SavingsCalculator from "./SavingsCalculator";
import Marquee from "../../components/services/Marquee";
import ProblemSection from "../../components/services/ProblemSection";
import IncludedSection from "../../components/services/IncludedSection";
import ProcessTimeline from "../../components/services/ProcessTimeline";
import PackagesPricing from "../../components/services/PackagesPricing";
import FaqSection from "../../components/services/FaqSection";
import NextServiceCards from "../../components/services/NextServiceCards";
import Reviews from "../../components/shared/Reviews";
import CtaBand from "../../components/services/CtaBand";
import {
  strip,
  problemStats,
  problems,
  builds,
  phases,
  packages,
  faqData,
  nextUp,
} from "../../../data/services/aiAutomations";
import JsonLd from "../../components/JsonLd";
import { pageMeta, pages, breadcrumbSchema, serviceSchema } from "../../../data/seo";

export const metadata = pageMeta(pages.aiAutomations);

export default function AiAutomationsPage() {
  return (
    <main className="svc-page">
      <JsonLd data={breadcrumbSchema([["Services", "/services"], ["AI Automations", "/services/ai-automations"]])} />
      <JsonLd data={serviceSchema("AI automation", pages.aiAutomations, packages)} />
      <Hero />
      <Marquee items={strip} />
      <ProblemSection
        eyebrowLabel="Why automate"
        title="Your team is the bottleneck by design."
        accentSubhead="Not because they are slow — because they are the only ones who can act."
        body="Leads go cold overnight. Approvals wait for someone to open their laptop. Data is retyped between four systems that never agreed to talk. None of that needs a bigger headcount."
        stats={problemStats}
        leftLabel="The friction we find"
        rightLabel="What the system does instead"
        rows={problems}
      />
      <IncludedSection
        eyebrowLabel="What we build"
        title="Six systems, built to your business."
        intro="Purpose-built automation, not a template workflow with your logo on it."
        items={builds}
      />
      <FeaturedCase />
      <ProcessTimeline
        eyebrowLabel="How it works"
        title="Six steps, pilot live in"
        accent="weeks."
        intro="One workflow goes live before we scope the next, so value arrives before the invoice does."
        steps={phases}
      />
      <SavingsCalculator />
      <PackagesPricing
        eyebrowLabel="Investment"
        title="Pricing that scales with you."
        intro={
          <>
            A ballpark before we talk. Every project gets a custom quote after the free audit. Read{" "}
            <Link href="/blog/ai-automation-cost">what AI automation costs</Link> or{" "}
            <Link href="/blog/n8n-pricing">what n8n costs to run</Link>.
          </>
        }
        packages={packages}
      />
      <Reviews lead="AI bot integration" />
      <FaqSection
        eyebrowLabel="FAQ"
        title="Automation questions."
        intro="Anything not covered here, ask on the audit call — data and security questions especially."
        faqData={faqData}
      />
      <NextServiceCards items={nextUp} />
      <CtaBand
        badgeText="Free audit, 30 minutes, no deck"
        title="Tell us the task nobody wants to do."
        body="We will map where automation pays off first, what it would cost and what it would save — whether or not you hire us."
        primaryLabel="Get your free audit"
      />
    </main>
  );
}
