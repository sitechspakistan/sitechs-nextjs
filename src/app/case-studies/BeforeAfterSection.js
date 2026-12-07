"use client";

import Link from "next/link";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import BeforeAfterCompare from "./BeforeAfterCompare";
import { beforeAfter } from "../../data/work";
import Arrow from "../components/Arrow";

export default function BeforeAfterSection() {
  const [headRef, headRevealed] = useRevealOnScroll();
  const [mediaRef, mediaRevealed] = useRevealOnScroll();

  return (
    <section className="work-ba-section theme-light">
      <div className="work-ba-section__inner">
        <div ref={headRef} className={`reveal reveal--up${headRevealed ? " is-visible" : ""}`}>
          <div className="eyebrow">Transformation in action</div>
          <div className="work-ba__head">
            <h2 className="problem-title">Before and after.</h2>
            <p className="problem-accent accent-italic">Same company, a completely different first impression.</p>
          </div>
        </div>

        <div
          ref={mediaRef}
          className={`reveal reveal--up${mediaRevealed ? " is-visible" : ""}`}
          style={{ marginTop: 34 }}
        >
          <BeforeAfterCompare />
        </div>

        <ul className="work-ba__changes">
          {beforeAfter.changes.map((change) => (
            <li key={change.title}>
              <h3>{change.title}</h3>
              <p className="work-ba__was">
                <span>Before</span>
                {change.before}
              </p>
              <p className="work-ba__now">
                <span>After</span>
                {change.after}
              </p>
            </li>
          ))}
        </ul>

        <div className="work-ba__caption">
          <span>{beforeAfter.caption}</span>
          <span className="work-ba__caption-meta">{beforeAfter.meta}</span>
          <Link href={beforeAfter.href} className="work-ba__link">
            Read the case study&nbsp;<Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
