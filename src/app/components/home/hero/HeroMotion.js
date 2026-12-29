"use client";

import { useEffect, useRef } from "react";
import { buildTimeline } from "./heroTimeline";

const CATCH_UP_MS = 90; // how softly the scene follows the scroll

// A tall area with a pinned panel inside. How far it has been scrolled decides
// how far the scene has played. The page itself always scrolls natively.
export default function HeroMotion({ children }) {
  const runRef = useRef(null);

  useEffect(() => {
    const run = runRef.current;
    const pin = run.firstElementChild;
    const stage = pin.firstElementChild;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let timeline;
    let frame = 0;
    let lastTime = 0;

    const scrolled = () => {
      if (still) return 1; // no motion: show the finished scene
      const distance = run.offsetHeight - pin.offsetHeight;
      return Math.min(1, Math.max(0, -run.getBoundingClientRect().top / distance));
    };
    let shown = scrolled();

    // Runs only while the scene is catching up, then stops.
    const step = (now) => {
      const left = scrolled() - shown;
      const settled = Math.abs(left) < 0.0005;
      shown += settled ? left : left * (1 - Math.exp(-(now - lastTime) / CATCH_UP_MS));
      lastTime = now;
      timeline?.seek(shown);
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const onScroll = () => {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(step);
    };

    // Runs once at the start, then again whenever the stage changes size.
    const sizes = new ResizeObserver(() => {
      timeline?.remove();
      timeline = buildTimeline(stage);
      timeline.seek(shown);
    });
    sizes.observe(stage);
    if (!still) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      sizes.disconnect();
      timeline?.remove();
    };
  }, []);

  return (
    <div className="hero__run" ref={runRef}>
      <div className="hero__pin" data-hero-pin="">
        {children}
      </div>
    </div>
  );
}
