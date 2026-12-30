"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";

const GA_ID = "G-HTX30J3VNZ";
const STORAGE_KEY = "sitechs-cookie-choice";
const OPEN_EVENT = "open-cookie-settings";

const savedChoice = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage blocked by the browser
  }
};

// Google sets its cookies on the widest domain it can, so try each one.
function deleteAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  document.cookie.split("; ").forEach((cookie) => {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; max-age=0; path=/${domain}`;
    });
  });
}

// Google Analytics loads only after the visitor accepts it.
export default function CookieConsent() {
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = savedChoice();
    setChoice(saved);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    // The question waits for the first scroll, so it never covers the top of a page.
    if (!saved) window.addEventListener("scroll", show, { once: true, passive: true });
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      window.removeEventListener("scroll", show);
    };
  }, []);

  const choose = (next) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    window[`ga-disable-${GA_ID}`] = next !== "accepted";
    if (next !== "accepted") deleteAnalyticsCookies();
    setChoice(next);
    setOpen(false);
  };

  return (
    <>
      {choice === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}
      {open && (
        <section className="consent" aria-label="Cookie choice">
          <p>
            May we use analytics cookies? They stay off unless you accept.{" "}
            <Link href="/cookie-policy">Cookie policy</Link>
          </p>
          <div className="consent__buttons">
            <button type="button" onClick={() => choose("declined")}>
              Decline
            </button>
            <button type="button" onClick={() => choose("accepted")}>
              Accept
            </button>
          </div>
        </section>
      )}
    </>
  );
}

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}
