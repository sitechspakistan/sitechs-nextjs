"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import useRevealOnScroll from "../../hooks/useRevealOnScroll";
import useMagnetic from "../../hooks/useMagnetic";

export default function CtaBand({ id = "contact", badgeText, title, body, primaryLabel, primaryHref = "/start-a-project" }) {
  const [ref, revealed] = useRevealOnScroll();
  const magnetic = useMagnetic();
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);
  // Other pages go through the router; "#section" links stay plain anchors.
  const PrimaryLink = primaryHref.startsWith("/") ? Link : "a";

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("info@sitechs.co").catch(() => {});
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id={id} className="svc-cta">
      <div className="svc-cta__inner">
        <div ref={ref} className={`svc-cta__content reveal reveal--up${revealed ? " is-visible" : ""}`}>
          <div className="svc-cta__badge">
            <span className="svc-cta__badge-dot" />
            {badgeText}
          </div>
          <h2 className="svc-cta__title">{title}</h2>
          <p className="svc-cta__body">{body}</p>
          <div className="svc-cta__actions">
            <PrimaryLink
              href={primaryHref}
              className="svc-cta__btn"
              onMouseMove={magnetic.onMouseMove}
              onMouseLeave={magnetic.onMouseLeave}
            >
              {primaryLabel}
            </PrimaryLink>
            <button type="button" className="svc-cta__copy" onClick={copyEmail}>
              {copied ? (
                "copied"
              ) : (
                <>
                  info@sitechs.co<span className="cta-copy-hint"> — copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
