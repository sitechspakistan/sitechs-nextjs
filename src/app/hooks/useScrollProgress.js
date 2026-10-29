"use client";

import { useEffect, useState } from "react";

// Tracks whether the page has scrolled past the nav threshold, plus overall
// scroll progress (0-100) for a top progress bar. On pages with a pinned
// landing section (#hero) the header only shrinks once that section is done.
// It shrinks while scrolling down and returns to full size on any scroll up.
export default function useScrollProgress(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;
    let compact = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const hero = document.getElementById("hero");
      const limit = hero ? hero.getBoundingClientRect().bottom + y - window.innerHeight : threshold;
      const past = y > Math.max(threshold, limit);
      if (!past) compact = false;
      else if (y > lastY + 4) compact = true;
      else if (y < lastY - 4) compact = false;
      if (Math.abs(y - lastY) > 4) lastY = y;
      setScrolled(compact);
      setStuck(past);
      setProgress(Math.min(100, (y / max) * 100));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [threshold]);

  return { scrolled, stuck, progress };
}
