"use client";

import { useEffect } from "react";

// Reveals every [data-reveal] element on the page as it scrolls into view.
// Only elements still below the screen are hidden, and only once this runs, so
// the first screen never flickers and the text is always there without JavaScript.
export default function HireMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            target.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 80}ms`);
            target.dataset.reveal = "in";
            io.unobserve(target);
          });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    document.querySelectorAll(".hire-page [data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.dataset.reveal = "wait";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return null;
}
