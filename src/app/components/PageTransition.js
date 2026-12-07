"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// On phones, eases the new page in after a navigation. The first load is left
// alone so it paints as early as possible, and desktop is not animated.
export default function PageTransition({ children }) {
  const ref = useRef(null);
  const pathname = usePathname();
  const previous = useRef(pathname);

  // Layout effect: the animation starts before the new page is first painted.
  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (!window.matchMedia("(max-width: 767px) and (prefers-reduced-motion: no-preference)").matches) return;

    // No fill mode, so no transform is left behind to affect sticky or fixed children.
    ref.current.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }, [pathname]);

  return <div ref={ref}>{children}</div>;
}
