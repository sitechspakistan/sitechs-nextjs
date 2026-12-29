import Link from "next/link";

// Every answer starts open, so visitors, search engines and AI tools can all
// read it. A click on a question closes it. No JavaScript needed.
// An item can have `more: { href, label }` for a link after its answer.
export default function FaqAccordion({ items }) {
  return (
    <div className="faq-list">
      {items.map((f, i) => (
        <details className="faq-item" key={f.q} open>
          <summary className="faq-question">
            <span className="faq-q-num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="faq-q-text">{f.q}</h3>
            <span className="faq-sign" aria-hidden="true" />
          </summary>
          <p className="faq-answer">
            {f.a}
            {f.more && (
              <>
                {" "}
                <Link href={f.more.href}>{f.more.label}</Link>
              </>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}
