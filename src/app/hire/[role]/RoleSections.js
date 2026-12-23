import Image from "next/image";
import Link from "next/link";
import AnchorLink from "../../components/AnchorLink";
import { Quote } from "../Sections";
import { heroPoints } from "../../../data/hire";
import { testimonials } from "../../../data/hireContent";
import { hireRoles } from "../../../data/hireRoles";
import caseStudies from "../../../data/caseStudies";
import { altFor } from "../../../data/imageAlt";

// Capital first letter, except for n8n, which is always lowercase.
const capital = (text) => (text.startsWith("n8n") ? text : text[0].toUpperCase() + text.slice(1));

export function RoleHero({ role }) {
  return (
    <section id="hire-top" className="hire-hero">
      <div className="hire-hero__inner">
        <div className="hire-hero__text">
          <nav className="svc-breadcrumb" aria-label="Breadcrumb">
            <Link href="/hire">Hire Talent</Link>
            <span aria-hidden="true">/</span>
            <span className="svc-breadcrumb__current" aria-current="page">
              {role.name}
            </span>
          </nav>
          <h1 className="hire-hero__title">{role.heading}</h1>
          <p className="hire-hero__body">{role.intro}</p>
          <div className="svc-hero__actions">
            <AnchorLink href="#request" className="btn btn--primary">
              Tell us what you need
            </AnchorLink>
            <AnchorLink href="#work" className="btn btn--outline">
              See related work
            </AnchorLink>
          </div>
          <ul className="hire-hero__points">
            {heroPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="hire-hero__media">
          <Image
            src={role.image.src}
            alt={role.image.alt}
            width={960}
            height={768}
            sizes="(max-width: 900px) 100vw, 640px"
            priority
          />
        </div>
      </div>
    </section>
  );
}

// A short, direct definition beside the key facts.
export function About({ role }) {
  return (
    <section className="hire-section hire-split">
      <div className="hire-split__intro" data-reveal="">
        <h2 className="hire-title">{role.question}</h2>
        <p className="hire-lead">{role.answer}</p>
      </div>
      <dl className="hire-facts">
        {role.facts.map((fact) => (
          <div key={fact.label} data-reveal="">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Tasks({ role }) {
  return (
    <section className="hire-band theme-light">
      <div className="hire-section">
        <h2 className="hire-title" data-reveal="">What our {role.name} can take on</h2>
        <ul className="role-tasks">
          {role.tasks.map((task) => (
            <li key={task.title} data-reveal="">
              <h3>{task.title}</h3>
              <p>{task.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Work({ role }) {
  return (
    <section id="work" className="hire-section">
      <h2 className="hire-title" data-reveal="">Related work</h2>
      <div className="role-work">
        {role.work.map(({ slug, text }) => {
          const { title, image } = caseStudies.find((cs) => cs.slug === slug);
          return (
            <Link href={`/case-studies/${slug}`} key={slug} data-reveal="">
              <div className="role-work__image">
                <Image src={image} alt={altFor(image, title)} fill sizes="(max-width: 760px) 100vw, 630px" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function Interview({ role }) {
  return (
    <section className="hire-band theme-light">
      <div className="hire-section">
        <h2 className="hire-title" data-reveal="">Four questions to ask before you hire</h2>
        <p className="hire-lead" data-reveal="">
          Use these with anyone you are considering, including us.
        </p>
        <table className="hire-table role-table">
          <thead>
            <tr>
              <th scope="col">Ask this</th>
              <th scope="col">A good answer</th>
            </tr>
          </thead>
          <tbody>
            {role.checks.map(({ q, a }) => (
              <tr key={q} data-reveal="">
                <th scope="row">{q}</th>
                <td data-label="A good answer">{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ClientQuote({ project }) {
  return (
    <section className="hire-band hire-band--plum">
      <div className="hire-section role-quote">
        <Quote item={testimonials.find((item) => item.project === project)} className="hire-quotes__lead" />
      </div>
    </section>
  );
}

export function OtherRoles({ current }) {
  return (
    <section className="hire-section">
      <h2 className="hire-title hire-title--small" data-reveal="">Other people you can hire</h2>
      <ul className="role-links" data-reveal="">
        {hireRoles
          .filter(({ slug }) => slug !== current)
          .map(({ slug, name }) => (
            <li key={slug}>
              <Link href={`/hire/${slug}`}>{capital(name)}</Link>
            </li>
          ))}
        <li>
          <Link href="/hire">See all roles</Link>
        </li>
      </ul>
    </section>
  );
}
