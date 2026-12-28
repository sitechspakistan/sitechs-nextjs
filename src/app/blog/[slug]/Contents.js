"use client";

import { useEffect, useState } from "react";
import jumpToAnchor from "../../components/jumpToAnchor";

// "On this page": stays beside the article and marks the section being read.
export default function Contents({ headings }) {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    // A heading counts as reached once it enters the top third of the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "0px 0px -66% 0px" }
    );
    headings.forEach(({ id }) => {
      const heading = document.getElementById(id);
      if (heading) io.observe(heading);
    });
    return () => io.disconnect();
  }, [headings]);

  return (
    <nav className="post-contents" aria-label="On this page">
      <p>On this page</p>
      <ol>
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`} onClick={jumpToAnchor} aria-current={id === current ? "true" : undefined}>
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
