"use client";

import { useEffect, useRef, useState } from "react";
import "../../styles/services-art.css";

// Illustrations for the four services: plain HTML/SVG, styled and animated in
// services-art.css. Everything is sized in container units, so each scene
// scales as one picture. Names and records shown are made-up examples.

function Check() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 6.4l2.6 2.6L10 3.6" />
    </svg>
  );
}

function Automations() {
  const wires = [
    "M30 33 C36 33 35 33 40 33",
    "M62 33 C68 33 66 14 71 14",
    "M62 33 C66 33 67 33 71 33",
    "M62 33 C68 33 66 52 71 52",
  ];
  return (
    <>
      <svg className="art-wires" viewBox="0 0 100 75" aria-hidden="true">
        {wires.map((d) => (
          <g key={d}>
            <path d={d} />
            <path d={d} className="art-wires__flow" />
          </g>
        ))}
      </svg>
      <div className="art-card art-ai__in">
        <b>New enquiry</b>
        <span>&ldquo;Can you quote us?&rdquo;</span>
      </div>
      <div className="art-ai__agent">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
        </svg>
        <b>AI agent</b>
        <span>qualifies</span>
      </div>
      {["CRM updated", "Reply drafted", "Call booked"].map((label, i) => (
        <div className={`art-card art-ai__out art-ai__out--${i + 1}`} key={label}>
          <i className="art-tick">
            <Check />
          </i>
          <b>{label}</b>
        </div>
      ))}
      <div className="art-card art-ai__approve">
        <span>Reply to John is ready for your review</span>
        <em>Approve</em>
      </div>
    </>
  );
}

function Design() {
  return (
    <>
      <div className="art-card art-ds__board">
        <div className="art-ds__nav">
          <i />
          <span />
          <span />
          <span />
        </div>
        <div className="art-ds__title">
          Make your
          <br />
          next move.
        </div>
        <div className="art-ds__line" />
        <div className="art-ds__line art-ds__line--short" />
        <div className="art-ds__btn">Get started</div>
        <div className="art-ds__tiles">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="art-card art-ds__type">
        <b>Aa</b>
        <span>Type scale</span>
      </div>
      <div className="art-card art-ds__colors">
        <i />
        <i />
        <i />
        <i />
        <span>Palette</span>
      </div>
      <div className="art-card art-ds__states">
        <em>Default</em>
        <em>Hover</em>
        <em>Disabled</em>
      </div>
      <div className="art-ds__cursor">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M1 1l5.4 13.6 2-5.9 5.9-2z" />
        </svg>
        <span>Designer</span>
      </div>
    </>
  );
}

// Each row is a line of "code": [token colour, width] pairs after an indent.
const CODE = [
  [0, ["k", 8], ["f", 14]],
  [3, ["k", 7], ["p", 5]],
  [6, ["t", 6], ["s", 16]],
  [9, ["t", 8], ["p", 11]],
  [9, ["f", 12], ["s", 9]],
  [6, ["t", 6]],
  [3, ["p", 3]],
  [0, ["p", 2]],
];

function Development() {
  return (
    <>
      <div className="art-card art-dev__editor">
        <div className="art-window__bar">
          <i />
          <i />
          <i />
          <span>page.tsx</span>
        </div>
        {CODE.map(([indent, ...tokens], row) => (
          <div className="art-dev__row" style={{ "--row": row, paddingLeft: `${indent * 0.45}cqw` }} key={row}>
            {tokens.map(([kind, width], i) => (
              <span className={`art-dev__tok art-dev__tok--${kind}`} style={{ width: `${width}cqw` }} key={i} />
            ))}
          </div>
        ))}
      </div>
      <div className="art-card art-dev__preview">
        <div className="art-window__bar">
          <i />
          <i />
          <i />
          <span>acme.com</span>
        </div>
        <div className="art-dev__hero" />
        <div className="art-dev__cols">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="art-card art-dev__checks">
        {["Types checked", "Tests passed", "Deployed"].map((label) => (
          <div key={label}>
            <i className="art-tick">
              <Check />
            </i>
            {label}
          </div>
        ))}
      </div>
    </>
  );
}

function Extensions() {
  return (
    <>
      <div className="art-card art-ext__browser">
        <div className="art-window__bar">
          <i />
          <i />
          <i />
          <span>network.example/john-doe</span>
          <em className="art-ext__icon">S</em>
        </div>
        <div className="art-ext__profile">
          <i />
          <b>John Doe</b>
          <span>Head of Ops · Acme Inc.</span>
        </div>
        <div className="art-ext__lines">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="art-card art-ext__popup">
        <b>Capture lead</b>
        {[
          ["Name", "John Doe"],
          ["Company", "Acme Inc."],
          ["Role", "Head of Ops"],
        ].map(([label, value]) => (
          <div className="art-ext__field" key={label}>
            <span>{label}</span>
            {value}
          </div>
        ))}
        <div className="art-ext__save">Save to CRM</div>
      </div>
      <div className="art-card art-ext__toast">
        <i className="art-tick">
          <Check />
        </i>
        <b>Saved to your CRM</b>
      </div>
    </>
  );
}

const SCENES = {
  automations: [Automations, "An AI agent turns a new enquiry into a CRM update, a drafted reply and a booked call"],
  design: [Design, "A page design with its type scale, colour palette and button states"],
  development: [Development, "A code editor beside the live website, with checks passing"],
  extensions: [Extensions, "A browser extension saving a profile to a CRM"],
};

export default function ServiceArt({ name }) {
  const ref = useRef(null);
  const [live, setLive] = useState(false);
  const [Scene, label] = SCENES[name];

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`art art--${name}${live ? " is-live" : ""}`} role="img" aria-label={label}>
      <Scene />
    </div>
  );
}

const ICONS = {
  automations: "M12 3l1.9 7.1L21 12l-7.1 1.9L12 21l-1.9-7.1L3 12l7.1-1.9z",
  design: "M4 20l4-1 11-11-3-3L5 16zM14 7l3 3",
  development: "M9 7l-5 5 5 5M15 7l5 5-5 5",
  extensions:
    "M10 4a2 2 0 114 0v2h4v4h-2a2 2 0 100 4h2v5h-5v-2a2 2 0 10-4 0v2H5v-5h2a2 2 0 100-4H5V6h5z",
};

export function ServiceIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}
