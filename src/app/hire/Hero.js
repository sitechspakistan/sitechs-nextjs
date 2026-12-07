"use client";

import { useParallax } from "../hooks/useParallax";
import useMagnetic from "../hooks/useMagnetic";
import jumpToAnchor from "../components/jumpToAnchor";
import TeamIllustration from "./TeamIllustration";
import { upworkProfile } from "../../data/home";
import Arrow from "../components/Arrow";

export default function Hero() {
  const glowRef = useParallax(0.12);
  const magnetic = useMagnetic();

  return (
    <section className="hire-hero">
      <div className="svc-hero__glow" ref={glowRef} />
      <div className="hire-hero__inner">
        <div>
          <div className="eyebrow">Hire talent · Staff augmentation</div>
          <h1 className="hire-hero__title">
            Extend your team, <span className="accent-italic">without the hiring cycle.</span>
          </h1>
          <p className="hire-hero__body">
            Add developers, designers and automation engineers from Sitechs to your own team. They work in your tools
            and on your priorities, for as long as you need them.
          </p>
          <div className="svc-hero__actions">
            <a
              href="#request"
              className="btn btn--primary"
              onClick={jumpToAnchor}
              onMouseMove={magnetic.onMouseMove}
              onMouseLeave={magnetic.onMouseLeave}
            >
              Tell us who you need
            </a>
            <a href="#roles" className="btn btn--outline" onClick={jumpToAnchor}>
              See the roles
            </a>
          </div>
          <a className="hire-hero__rating" href={upworkProfile.href} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">★★★★★</span>
            <span>
              {upworkProfile.rating} on Upwork from {upworkProfile.ratings} client ratings&nbsp;<Arrow />
            </span>
          </a>
        </div>

        <TeamIllustration />
      </div>
    </section>
  );
}
