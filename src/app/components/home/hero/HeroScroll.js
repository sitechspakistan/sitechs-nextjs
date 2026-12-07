"use client";

import { useEffect } from "react";
import { MOBILE_MQ } from "./heroData";

// Renders nothing. Loads the animation code after hydration/idle so GSAP never
// competes with the hero's LCP paint.
export default function HeroScroll() {
  useEffect(() => {
    const root = document.getElementById("hero");
    if (!root) return;

    let cancelled = false;
    let cleanup;
    let run = 0;

    const start = () => {
      const mine = ++run;
      import("./heroController")
        .then((mod) => mod.initHero(root))
        .then((dispose) => {
          if (cancelled || mine !== run) dispose?.();
          else cleanup = dispose;
        });
    };

    // Desktop and phone behave differently, so crossing the breakpoint starts over.
    const mq = window.matchMedia(MOBILE_MQ);
    const restart = () => {
      cleanup?.();
      cleanup = undefined;
      start();
    };
    mq.addEventListener("change", restart);

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 800 })
      : window.setTimeout(start, 0);

    return () => {
      cancelled = true;
      mq.removeEventListener("change", restart);
      if (window.cancelIdleCallback && window.requestIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup?.();
    };
  }, []);

  return null;
}
