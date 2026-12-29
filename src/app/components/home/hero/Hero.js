import HeroForm from "./HeroForm";
import HeroMotion from "./HeroMotion";
import HeroStage from "./HeroStage";
import { rating } from "../../../../data/reviews";
import "../../../../styles/hero.css";

// Home page hero. The text stays in place while the scene beside it plays with
// the scroll: the visitor's website lifts off and shows the work underneath.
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
        <HeroMotion>
          <HeroStage />
        </HeroMotion>
      </div>
    </section>
  );
}
