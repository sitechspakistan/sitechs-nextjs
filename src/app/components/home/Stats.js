"use client";

import useRevealOnScroll from "../../hooks/useRevealOnScroll";
import { statsData } from "../../../data/home";

export default function Stats() {
  const [ref, revealed] = useRevealOnScroll();

  return (
    <section className="stats-section">
      <div ref={ref} className={`stats-grid reveal reveal--up${revealed ? " is-visible" : ""}`}>
        {statsData.map((s) => (
          <div key={s.label}>
            <div className="stat__value">{s.value}</div>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
