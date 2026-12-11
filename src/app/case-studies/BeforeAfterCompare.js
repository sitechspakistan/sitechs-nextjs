"use client";

import { useEffect, useRef, useState } from "react";

// `pos` is how much of the "before" screenshot shows, from the left, in %.
const VIEWS = [
  { label: "Before", pos: 100 },
  { label: "Split", pos: 50 },
  { label: "After", pos: 0 },
];
const KEY_STEP = 5;
const clamp = (n) => Math.min(100, Math.max(0, n));

export default function BeforeAfterCompare() {
  const stageRef = useRef(null);
  const draggingRef = useRef(false);
  const timersRef = useRef([]);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  // Any interaction cancels the intro sweep.
  const stopDemo = () => timersRef.current.forEach(clearTimeout);

  const moveTo = (value) => {
    stopDemo();
    setPos(clamp(value));
  };

  const moveToPointer = (e) => {
    const rect = stageRef.current.getBoundingClientRect();
    moveTo(((e.clientX - rect.left) / rect.width) * 100);
  };

  const onPointerDown = (e) => {
    stageRef.current.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setDragging(true);
    moveToPointer(e);
  };

  const onPointerMove = (e) => {
    if (draggingRef.current) moveToPointer(e);
  };

  const endDrag = () => {
    draggingRef.current = false;
    setDragging(false);
  };

  const onKeyDown = (e) => {
    const next = { ArrowLeft: pos - KEY_STEP, ArrowRight: pos + KEY_STEP, Home: 0, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    moveTo(next);
  };

  // Sweep once, when the comparison is actually on screen, to show it moves.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timersRef.current = [
          [400, 82],
          [1300, 18],
          [2200, 50],
        ].map(([delay, value]) => setTimeout(() => setPos(value), delay));
      },
      { threshold: 0.6 }
    );
    io.observe(stageRef.current);
    return () => {
      io.disconnect();
      stopDemo();
    };
  }, []);

  return (
    <div className={`work-ba${dragging ? " is-dragging" : ""}`} style={{ "--pos": `${pos}%` }}>
      <div className="work-ba__chrome">
        <span className="work-ba__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="work-ba__url">creativetriplet.com</span>
        <div className="work-ba__views" role="group" aria-label="Choose a view">
          {VIEWS.map((view) => (
            <button
              type="button"
              key={view.label}
              className="work-ba__view"
              aria-pressed={pos === view.pos}
              onClick={() => moveTo(view.pos)}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stageRef}
        className="work-ba__stage"
        role="slider"
        tabIndex={0}
        aria-label="Compare the website before and after the redesign"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% before, ${Math.round(100 - pos)}% after`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <img
          src="/assets/images/before-after/ct-after.jpg"
          alt="Creative Triplet animation video agency homepage after the website redesign by Sitechs"
          width="2000"
          height="1057"
          loading="lazy"
          className="work-ba__shot"
          draggable={false}
        />
        <img
          src="/assets/images/before-after/ct-before.png"
          alt="Creative Triplet explainer video website homepage before the redesign"
          width="1430"
          height="742"
          loading="lazy"
          className="work-ba__shot work-ba__shot--before"
          draggable={false}
        />
        <div className="work-ba__handle" aria-hidden="true">
          <span className="work-ba__handle-dot">‹ ›</span>
        </div>
        <span className="work-ba__pill work-ba__pill--before" style={{ opacity: pos > 14 ? 1 : 0 }} aria-hidden="true">
          Before
        </span>
        <span className="work-ba__pill work-ba__pill--after" style={{ opacity: pos < 86 ? 1 : 0 }} aria-hidden="true">
          After
        </span>
      </div>
    </div>
  );
}
