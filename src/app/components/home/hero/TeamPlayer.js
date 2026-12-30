"use client";

import { useEffect, useRef, useState } from "react";

// Plays the scene like a short looping video, with a pause button. The
// animation code loads when the scene first comes into view, and playback
// stops whenever it is off screen.
export default function TeamPlayer({ children }) {
  const stageRef = useRef(null);
  const sceneRef = useRef(null);
  const playingRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [seen, setSeen] = useState(false);
  const playing = onScreen && !paused;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    playingRef.current = playing;
    sceneRef.current?.timeline.paused(!playing);
  }, [playing]);

  useEffect(() => {
    if (!seen) return;
    let sizes;
    let left = false;

    import("./teamTimeline").then(({ buildScene, FINISHED }) => {
      if (left) return;
      // Visitors who ask for less motion see the finished website, standing still.
      let time = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? FINISHED : 0;
      // Runs once at the start, then again whenever the stage changes size.
      sizes = new ResizeObserver(() => {
        if (sceneRef.current) {
          time = sceneRef.current.timeline.time();
          sceneRef.current.remove();
        }
        sceneRef.current = buildScene(stageRef.current);
        sceneRef.current.timeline.time(time).paused(!playingRef.current);
      });
      sizes.observe(stageRef.current);
    });

    return () => {
      left = true;
      sizes?.disconnect();
      sceneRef.current?.remove();
      sceneRef.current = null;
    };
  }, [seen]);

  return (
    <div
      className={`hero-stage${playing ? "" : " hero-stage--paused"}`}
      ref={stageRef}
      role="group"
      aria-label="How the Sitechs team finishes your website"
    >
      {children}
      <button
        className="hero-stage__toggle"
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play animation" : "Pause animation"}
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d={paused ? "M4 2l10 6-10 6z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"} />
        </svg>
      </button>
    </div>
  );
}
