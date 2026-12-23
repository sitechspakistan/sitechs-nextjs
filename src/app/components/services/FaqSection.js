import FaqAccordion from "../shared/FaqAccordion";
import JsonLd from "../JsonLd";
import { faqSchema } from "../../../data/seo";

// `children` appear under the intro, beside the questions.
export default function FaqSection({ eyebrowLabel, title, intro, faqData, defaultOpenIndex = 0, children }) {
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
          {children}
        </div>
        <FaqAccordion items={faqData} defaultOpenIndex={defaultOpenIndex} />
      </div>
    </section>
  );
}
