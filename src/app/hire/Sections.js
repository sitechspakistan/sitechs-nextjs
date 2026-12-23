import Image from "next/image";
import Link from "next/link";
import AnchorLink from "../components/AnchorLink";
import ChooseModel from "./ChooseModel";
import { engagementModels, hireSteps, faqPhoto } from "../../data/hire";
import { facts, smallJobs, comparison, testimonials } from "../../data/hireContent";
import { CONTACT_EMAIL } from "../../data/seo";

// A plain definition and the key facts, near the top for readers and AI search.
export function AtAGlance() {
  return (
    <section className="hire-section hire-split">
      <div className="hire-split__intro" data-reveal="">
        <h2 className="hire-title">Extra hands, without a long hiring process</h2>
        <p className="hire-lead">
          Hiring through Sitechs means our developers, designers and AI automation engineers work as part of your team. This
          is also called staff augmentation. You set the priorities and direct the work. We employ and support the person.
        </p>
      </div>
      <dl className="hire-facts">
        {facts.map((fact) => (
          <div key={fact.label} data-reveal="">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SmallJobs() {
  return (
    <section id="small-jobs" className="hire-section">
      <h2 className="hire-title" data-reveal="">Only need one thing done?</h2>
      <p className="hire-lead" data-reveal="">
        You do not have to hire a person to get help. These are common small jobs we take on, each with its scope and price
        agreed first.
      </p>
      <div className="hire-jobs">
        {smallJobs.map((group) => (
          <div key={group.title} data-reveal="">
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="hire-jobs__price">{group.price}</p>
            <Link href={group.href}>{group.link}</Link>
          </div>
        ))}
      </div>
      <AnchorLink href="#request" className="btn btn--outline hire-jobs__cta">
        Ask about a small job
      </AnchorLink>
    </section>
  );
}

export function WaysToHire() {
  return (
    <section className="hire-band theme-light">
      <div className="hire-section">
        <h2 className="hire-title" data-reveal="">Four ways to hire</h2>
        <ul className="hire-models" data-reveal="">
          {engagementModels.map((model) => (
            <li key={model.name}>
              <h3>{model.name}</h3>
              <p className="hire-models__title">{model.title}</p>
              <p>{model.body}</p>
              <p className="hire-models__best">
                <span>Best for</span>
                {model.best}
              </p>
              <ChooseModel name={model.name} />
            </li>
          ))}
        </ul>

        <h2 className="hire-title hire-title--small" data-reveal="">Employee, freelancer or Sitechs?</h2>
        <table className="hire-table">
          <thead>
            <tr>
              <td />
              {comparison.columns.map((column) => (
                <th scope="col" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.label} data-reveal="">
                <th scope="row">{row.label}</th>
                {row.values.map((value, i) => (
                  <td data-label={comparison.columns[i]} key={comparison.columns[i]}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="hire-section">
      <h2 className="hire-title" data-reveal="">How hiring works</h2>
      <p className="hire-lead" data-reveal="">
        You meet the person and see the terms in writing before you commit to anything.
      </p>
      <ol className="hire-steps">
        {hireSteps.map((step) => (
          <li key={step.title} data-reveal="">
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Quote({ item, className }) {
  return (
    <figure className={className} data-reveal="">
      <blockquote>
        <span>{item.text}</span>
      </blockquote>
      <figcaption>
        Client, {item.project}, {item.year}
      </figcaption>
    </figure>
  );
}

export function ClientQuotes() {
  const [lead, ...others] = testimonials;
  return (
    <section className="hire-band hire-band--plum">
      <div className="hire-section">
        <h2 className="hire-title hire-title--small" data-reveal="">What clients say about working with us</h2>
        <div className="hire-quotes">
          <Quote item={lead} className="hire-quotes__lead" />
          <div className="hire-quotes__side">
            {others.map((item) => (
              <Quote item={item} key={item.project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Sits under the FAQ heading, beside the questions.
export function AskUs() {
  return (
    <div className="hire-ask" data-reveal="">
      <Image src={faqPhoto.src} alt={faqPhoto.alt} width={800} height={500} sizes="(max-width: 900px) 100vw, 400px" />
      <div>
        <h3>Still have a question?</h3>
        <p>Ask us directly. A person replies within one working day.</p>
        <AnchorLink href="#request" className="btn btn--primary">
          Send us a message
        </AnchorLink>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
    </div>
  );
}
