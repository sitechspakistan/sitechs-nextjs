"use client";

import { useEffect } from "react";

// Renders nothing. Loads the animation code after hydration/idle so GSAP never
// competes with the hero's LCP paint.
export default function HeroScroll() {
  useEffect(() => {
    const root = document.getElementById("hero");
    if (!root) return;

    let cancelled = false;
    let cleanup;

    const start = () => {
      import("./heroController")
        .then((mod) => mod.initHero(root))
        .then((dispose) => {
          if (cancelled) dispose?.();
          else cleanup = dispose;
        });
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 800 })
      : window.setTimeout(start, 0);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && window.requestIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup?.();
    };
  }, []);

  return null;
}
