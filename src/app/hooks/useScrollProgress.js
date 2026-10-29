"use client";

import { useEffect, useRef, useState } from "react";

// Tracks whether the page has scrolled past the nav threshold, plus overall
// scroll progress for a top progress bar (via barRef). On pages with a pinned
// landing section (#hero) the header only shrinks once that section is done.
// It shrinks while scrolling down and returns to full size on any scroll up.
export default function useScrollProgress(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  const [stuck, setStuck] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;
    let compact = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const hero = document.getElementById("hero");
      // The pinned panel is sized in svh, so unlike innerHeight it doesn't change with the phone URL bar.
      const limit = hero ? hero.getBoundingClientRect().bottom + y - hero.firstElementChild.offsetHeight : threshold;
      const past = y > Math.max(threshold, limit);
      if (!past) compact = false;
      else if (y > lastY + 4) compact = true;
      else if (y < lastY - 4) compact = false;
      if (Math.abs(y - lastY) > 4) lastY = y;
      setScrolled(compact);
      setStuck(past);
      // Written straight to the DOM so scrolling never re-renders the header.
      if (barRef.current) barRef.current.style.width = `${Math.min(100, (y / max) * 100).toFixed(2)}%`;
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

  return { scrolled, stuck, barRef };
}
