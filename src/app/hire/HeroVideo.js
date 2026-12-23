"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { heroVideo } from "../../data/hire";

// The still image paints first. The video loads after the page has finished, in a
// smaller size on phones, and not at all for people who save data or reduce motion.
export default function HeroVideo() {
  const ref = useRef(null);
  const [src, setSrc] = useState("");
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (navigator.connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const load = () => setSrc(window.matchMedia("(max-width: 760px)").matches ? heroVideo.small : heroVideo.large);
    if (document.readyState === "complete") {
      load();
      return;
    }
    window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  // Plays only while on screen, and stays paused if the visitor paused it.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (paused) {
      video.pause();
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {}); // blocked in iPhone low power mode: the still stays
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [src, paused]);

  return (
    <div className="hire-hero__media">
      <Image
        src={heroVideo.poster}
        alt={heroVideo.alt}
        width={960}
        height={768}
        sizes="(max-width: 900px) 100vw, 640px"
        priority
      />
      {src && (
        <video
          ref={ref}
          className={ready ? "is-ready" : undefined}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setReady(true)}
        />
      )}
      {ready && (
        <button type="button" aria-label={paused ? "Play video" : "Pause video"} onClick={() => setPaused((v) => !v)}>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
          </svg>
        </button>
      )}
    </div>
  );
}
