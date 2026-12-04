import FaqAccordion from "../shared/FaqAccordion";
import JsonLd from "../JsonLd";
import { faqSchema } from "../../../data/seo";

export default function FaqSection({ eyebrowLabel, title, intro, faqData, defaultOpenIndex = 0 }) {
  return (
    <section id="faq" className="svc-faq-section">
      <JsonLd data={faqSchema(faqData)} />
      <div className="svc-faq-grid">
        <div className="svc-faq-intro">
          <div className="eyebrow">
            {eyebrowLabel}
          </div>
          <h2 className="svc-faq-title">{title}</h2>
          <p className="svc-faq-desc">{intro}</p>
        </div>
        <FaqAccordion items={faqData} defaultOpenIndex={defaultOpenIndex} />
      </div>
    </section>
  );
}
