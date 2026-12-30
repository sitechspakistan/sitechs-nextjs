import HeroForm from "./HeroForm";
import TeamPlayer from "./TeamPlayer";
import TeamScene from "./TeamScene";
import { rating } from "../../../../data/reviews";
import "../../../../styles/hero.css";

// Home page hero: the offer and form, beside a looping scene of the Sitechs
// crew turning a rough AI draft into a live website.
export default function Hero() {
  return (
    <section className="hero theme-light" id="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">AI automation &amp; development agency since 2022</p>
          <h1 className="hero__title" id="hero-title">
            Your next <br />
            AI-enabled <span className="accent-italic">technology partner</span>
          </h1>
          <p className="hero__lead">
            AI can design your website in an afternoon. We build and run everything that has to sit underneath it.
          </p>
          <HeroForm />
          <p className="hero__proof">
            <strong>{rating.score}</strong> average from {rating.count} client ratings, <strong>235</strong> products shipped
          </p>
        </div>
        <TeamPlayer>
          <TeamScene />
        </TeamPlayer>
      </div>
    </section>
  );
}
