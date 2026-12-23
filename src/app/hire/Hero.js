import AnchorLink from "../components/AnchorLink";
import HeroVideo from "./HeroVideo";
import { heroPoints } from "../../data/hire";

export default function Hero() {
  return (
    <section id="hire-top" className="hire-hero">
      <div className="hire-hero__inner">
        <div className="hire-hero__text">
          <h1 className="hire-hero__title">Hire AI engineers, developers and designers for your team</h1>
          <p className="hire-hero__body">
            Need an AI automation engineer, a Next.js developer or a UI/UX designer? Tell us the work. We propose someone
            who fits, you meet them, and they join your team full-time, part-time or for one project.
          </p>
          <div className="svc-hero__actions">
            <AnchorLink href="#request" className="btn btn--primary">
              Tell us who you need
            </AnchorLink>
            <AnchorLink href="#roles" className="btn btn--outline">
              See the roles
            </AnchorLink>
          </div>
          <ul className="hire-hero__points">
            {heroPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <HeroVideo />
      </div>
    </section>
  );
}
