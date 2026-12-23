"use client";

import { useEffect, useState } from "react";
import AnchorLink from "../components/AnchorLink";

// Phones only: a button that stays at the bottom of the screen between the hero
// and the form, so the form is always one tap away.
export default function MobileCta({ count }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hire-top");
    const form = document.getElementById("request");
    const covered = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
        // Past the form counts as covered too: the button has nothing left to do.
        covered.set(target, isIntersecting || (target === form && boundingClientRect.top < 0));
      });
      setShow(!covered.get(hero) && !covered.get(form));
    });
    io.observe(hero);
    io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`hire-cta${show ? " hire-cta--show" : ""}`}>
      <AnchorLink href="#request" className="btn btn--primary">
        {count ? `Finish your request (${count} selected)` : "Tell us who you need"}
      </AnchorLink>
    </div>
  );
}
