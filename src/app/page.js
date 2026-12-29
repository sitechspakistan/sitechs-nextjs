import Hero from "./components/home/hero/Hero";
import ClientLogos from "./components/home/ClientLogos";
import Work from "./components/home/Work";
import Services from "./components/home/Services";
import Stats from "./components/home/Stats";
import Process from "./components/home/Process";
import EngagementPlans from "./components/home/EngagementPlans";
// ConvoLead section is hidden for now.
// import ConvoLeadPromo from "./components/home/ConvoLeadPromo";
import Reviews from "./components/shared/Reviews";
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
      <Hero />
      <ClientLogos />
      <Work />
      <Services />
      <Stats />
      <Process />
      <EngagementPlans />
      {/* <ConvoLeadPromo /> */}
      <Reviews />
      <Faq />
      <ClosingCta />
    </main>
  );
}
