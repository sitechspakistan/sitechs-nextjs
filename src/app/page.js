// Previous hero ("We automate [industry] and design the rest") — kept for rollback, not rendered.
// import Hero from "./components/home/Hero";
import HeroChaosToSystem from "./components/home/hero/HeroChaosToSystem";
import KineticStrip from "./components/home/KineticStrip";
import ClientLogos from "./components/home/ClientLogos";
import Work from "./components/home/Work";
import Services from "./components/home/Services";
import Stats from "./components/home/Stats";
import Process from "./components/home/Process";
import EngagementPlans from "./components/home/EngagementPlans";
// ConvoLead section is hidden for now.
// import ConvoLeadPromo from "./components/home/ConvoLeadPromo";
import Testimonials from "./components/home/Testimonials";
import Faq from "./components/home/Faq";
import ClosingCta from "./components/home/ClosingCta";
import JsonLd from "./components/JsonLd";
import { pageMeta, pages, faqSchema } from "../data/seo";
import { faqData } from "../data/home";

export const metadata = pageMeta(pages.home);

export default function Home() {
  return (
    <main className="home">
      <JsonLd data={faqSchema(faqData)} />
      {/* <Hero /> */}
      <HeroChaosToSystem />
      <KineticStrip />
      <ClientLogos />
      <Work />
      <Services />
      <Stats />
      <Process />
      <EngagementPlans />
      {/* <ConvoLeadPromo /> */}
      <Testimonials />
      <Faq />
      <ClosingCta />
    </main>
  );
}
