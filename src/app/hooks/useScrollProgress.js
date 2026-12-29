"use client";

import { useEffect, useRef, useState } from "react";

// Tracks whether the page has scrolled past the nav threshold, plus overall
// scroll progress for a top progress bar (via barRef). On pages with a pinned
// landing section ([data-hero-pin]) the header only shrinks once that section is done.
// It shrinks while scrolling down and returns to full size on scrolling back up.
// Travel needed in one direction before the header changes size, so trackpad
// jitter and small corrections don't flip it back and forth.
const SHRINK_AFTER = 48;
const EXPAND_AFTER = 24;

export default function useScrollProgress(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  const [stuck, setStuck] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    let turnY = window.scrollY; // furthest point reached against the next change
    let compact = false;

    const update = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      // Clamped so the iOS rubber-band bounce doesn't count as scrolling back.
      const y = Math.min(max, Math.max(0, window.scrollY));
      const pin = document.querySelector("[data-hero-pin]");
      // The pinned panel is sized in svh, so unlike innerHeight it doesn't change with the phone URL bar.
      const limit = pin ? pin.parentElement.getBoundingClientRect().bottom + y - pin.offsetHeight : threshold;
      const past = y > Math.max(threshold, limit);
      if (!past) {
        compact = false;
        turnY = y;
      } else {
        turnY = compact ? Math.max(turnY, y) : Math.min(turnY, y);
        if (compact ? turnY - y > EXPAND_AFTER : y - turnY > SHRINK_AFTER) {
          compact = !compact;
          turnY = y;
        }
      }
      setScrolled(compact);
      setStuck(past);
      // Written straight to the DOM so scrolling never re-renders the header.
      if (barRef.current) barRef.current.style.transform = `scaleX(${(y / max).toFixed(4)})`;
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
