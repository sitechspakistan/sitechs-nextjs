import Link from "next/link";
import "../../../../styles/hero-chaos.css";
import ChaosItem from "./ChaosItem";
import HeroScroll from "./HeroScroll";
import { ITEMS, METRICS } from "./heroData";

// "Chaos to system" hero. Scroll progress 0→1 through this pinned section
// (see heroScroll.js) flies the messy items into the pipeline.
// The previous hero is kept in ../Hero.js for rollback (not rendered).
export default function HeroChaosToSystem() {
  return (
    <section className="ch-hero" id="hero" aria-labelledby="ch-title">
      <div className="ch-sticky">
        <div className="ch-grid" aria-hidden="true" />

        <div className="ch-stage">
          <div className="ch-layer">
            <p className="ch-eyebrow">
              <span className="d-only">AI automation &amp; digital product studio — since 2014</span>
              <span className="m-only">AI automation studio — since 2014</span>
            </p>

            <div className="ch-headbox">
              <h1 className="ch-h1" id="ch-title">
                <span className="fa">
                  This is
                  <br />
                  your week.
                </span>
                <span className="fb" aria-hidden="true">
                  This is your week, <span className="accent-italic">automated.</span>
                </span>
              </h1>
            </div>

            <div className="ch-subbox">
              <p className="ch-sub">
                <span className="fa">
                  <span className="d-only">
                    Enquiries waiting since Tuesday. A report rebuilt by hand every Friday. Three versions of the same
                    spreadsheet.
                  </span>
                  <span className="m-only">
                    Enquiries waiting since Tuesday. A report rebuilt by hand every Friday. Three versions of one
                    spreadsheet.
                  </span>
                </span>
                <span className="fb" aria-hidden="true">
                  <span className="d-only">
                    We find the hours your team loses to manual work, then build the agents and pipelines that take
                    them back. Most go live in 2–4 weeks.
                  </span>
                  <span className="m-only">
                    We find the hours your team loses to manual work and build the agents that take them back. Live in
                    2–4 weeks.
                  </span>
                </span>
              </p>
            </div>

            <div className="ch-ctas">
              <Link href="/start-a-project" className="btn btn--primary">
                Book a free automation audit
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
              <Link href="/case-studies" className="btn btn--outline ch-cta2">
                See the work
              </Link>
            </div>
            <p className="ch-micro">30 minutes · no deck · no obligation</p>

            <button className="ch-scrub" id="ch-scrub" type="button">
              <svg className="ch-scrub__icon" aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="5" y="1.5" width="8" height="15" rx="4" />
                <path d="M9 5v3" />
              </svg>
              <span className="ch-scrub__end" aria-hidden="true">CHAOS</span>
              <span className="ch-track" aria-hidden="true">
                <span id="ch-bar" />
              </span>
              <span className="ch-scrub__end" aria-hidden="true">SYSTEM</span>
              <span className="ch-hint" id="ch-hint">Scroll to sort it out</span>
            </button>

            <div className="ch-chip" id="ch-chip" aria-hidden="true">
              <span className="ch-dot ch-dot--warn" />
              ~20 hrs/week lost to this
            </div>

            <div className="ch-panel" id="ch-panel" aria-hidden="true">
              <div className="ch-panel__head">
                <span>Your week, as a system</span>
                <span className="ch-panel__live">
                  <span className="ch-dot" />
                  <span className="d-only">Running · 0 manual steps</span>
                  <span className="m-only">Running</span>
                </span>
              </div>
              <span className="ch-collabel ch-collabel--1">01 — CAPTURED</span>
              <span className="ch-collabel ch-collabel--2">02 — HANDLED</span>
              <span className="ch-collabel ch-collabel--3">03 — LOGGED &amp; REPORTED</span>
            </div>

            <div aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={`ch-flow ch-flow--${n}`} />
              ))}
              <span className="ch-flowv ch-flowv--0" />
              <span className="ch-flowv ch-flowv--1" />
            </div>

            <div className="ch-items" aria-hidden="true">
              {ITEMS.map((item, i) => (
                <ChaosItem key={item.key} index={i} />
              ))}
            </div>

            <div className="ch-metrics" id="ch-metrics">
              {METRICS.map((metric) => (
                <div className="ch-metric" key={metric.d}>
                  <strong>
                    <span className="d-only">{metric.d}</span>
                    <span className="m-only">{metric.m}</span>
                  </strong>
                  <span>
                    <span className="d-only">{metric.dl}</span>
                    <span className="m-only">{metric.ml}</span>
                  </span>
                  <em>
                    <span className="d-only">{metric.src[0]}</span>
                    <span className="m-only">{metric.src[1]}</span>
                  </em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <HeroScroll />
    </section>
  );
}
