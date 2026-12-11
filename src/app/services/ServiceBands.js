"use client";

import Link from "next/link";
import Image from "next/image";
import useCountUp from "../hooks/useCountUp";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import ServiceArt from "../components/ServiceArt";
import { bandData } from "../../data/services/index";
import { altFor } from "../../data/imageAlt";
import Arrow from "../components/Arrow";

// The illustration, the promise and real projects for one service.
function Showcase({ band, order }) {
  return (
    <div className="service-showcase" style={{ order }}>
      <ServiceArt name={band.art} />
      <p className="service-band__promise accent-italic">{band.promise}</p>
      {band.work.length > 0 && (
        <div className="service-showcase__work">
          {band.work.map((item) => (
            <Link href={`/case-studies/${item.slug}`} className="service-showcase__case" key={item.slug}>
              <Image src={item.image} alt={altFor(item.image)} width={72} height={52} />
              <span>
                <small>Case study</small>
                {item.title}&nbsp;<Arrow />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Band({ band, index }) {
  const [countRef, count] = useCountUp(band.count);
  const [revealRef, revealed] = useRevealOnScroll();
  const flip = index % 2 === 1;

  return (
    <section id={band.id} className={`service-band${band.dark ? " theme-dark-band" : " theme-light-band"}`}>
      <div className="service-band__inner">
        <div className="service-band__header">
          <span className="service-band__n">{band.n}</span>
          <h2 className="service-band__title">{band.title}</h2>
          {band.flagship && <span className="service-band__badge">Flagship</span>}
          <span className="service-band__rule" />
        </div>

        <div ref={revealRef} className={`service-band__grid reveal${revealed ? " is-visible" : ""}`}>
          <div className="service-band__card" style={{ order: flip ? 2 : 1 }}>
            <div className="service-band__count-row">
              <span ref={countRef} className="service-band__count">
                {count}+
              </span>
              <span className="service-band__count-arrow">
                <Arrow />
              </span>
            </div>
            <div className="service-band__count-label">{band.countLabel}</div>
            <p className="service-band__body">{band.body}</p>
            <ul className="service-band__gets">
              {band.gets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="service-band__stack">
              {band.stack.map((s) => (
                <span className="service-band__stack-item" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div className="service-band__footer">
              <span className="service-band__foot">{band.foot}</span>
              <Link href={band.href} className="service-band__cta">
                Explore {band.title} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <Showcase band={band} order={flip ? 1 : 2} />
        </div>
      </div>
    </section>
  );
}

export default function ServiceBands() {
  return (
    <>
      {bandData.map((band, i) => (
        <Band band={band} index={i} key={band.id} />
      ))}
    </>
  );
}
