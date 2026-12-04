// Hero artwork: your people and Sitechs people at one desk, with the sprint
// board behind them. Pure SVG; motion lives in hire.css.

const INK = "#14131a";

// Hair drawn behind the head (`back`) and over it (`front`).
const HAIR = {
  short: {
    front: <path d="M-36 234C-41 192-12 187 4 190C30 192 40 208 35 236C31 218 22 209 12 208C-4 222-24 220-36 234Z" />,
  },
  long: {
    back: <path d="M-42 286C-50 212-36 190 0 190C36 190 50 212 42 286C28 294-28 294-42 286Z" />,
    front: <path d="M-35 230C-33 200-12 194 4 195C26 196 36 210 35 232C18 228 4 218-2 206C-10 220-22 228-35 230Z" />,
  },
  bun: {
    back: <circle cx="0" cy="187" r="17" />,
    front: <path d="M-35 234C-39 200-20 194 0 194C20 194 39 200 35 234C28 216 16 210 0 210C-16 210-28 216-35 234Z" />,
  },
  curly: {
    front: (
      <>
        {[
          [-30, 214],
          [-20, 200],
          [-4, 194],
          [13, 196],
          [27, 205],
          [32, 220],
        ].map(([x, y]) => (
          <circle cx={x} cy={y} r="13" key={x} />
        ))}
      </>
    ),
  },
};

function Person({ x, skin, hair, hairColor, shirt, glasses, headphones, sitechs }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g fill={hairColor}>{HAIR[hair].back}</g>
      <path d="M-54 374V326C-54 294-32 276 0 276S54 294 54 326V374Z" fill={shirt} />
      <rect x="-11" y="252" width="22" height="34" rx="11" fill={skin} />
      <path d="M-14 277Q0 296 14 277Z" fill={skin} />
      <circle cx="-33" cy="236" r="6.5" fill={skin} />
      <circle cx="33" cy="236" r="6.5" fill={skin} />
      <circle cx="0" cy="232" r="34" fill={skin} />
      <g fill={hairColor}>{HAIR[hair].front}</g>
      <circle cx="-12" cy="234" r="3.2" fill={INK} />
      <circle cx="12" cy="234" r="3.2" fill={INK} />
      <path d="M-9 247Q0 255 9 247" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      {glasses && (
        <g fill="none" stroke={INK} strokeWidth="2.4">
          <circle cx="-12" cy="234" r="9.5" />
          <circle cx="12" cy="234" r="9.5" />
          <path d="M-2.5 233h5" />
        </g>
      )}
      {headphones && (
        <g>
          <path d="M-37 236C-41 176 41 176 37 236" fill="none" stroke="#f4f2ee" strokeWidth="6" />
          <rect x="-43" y="223" width="13" height="28" rx="6.5" fill="#f4f2ee" />
          <rect x="30" y="223" width="13" height="28" rx="6.5" fill="#f4f2ee" />
        </g>
      )}
      {sitechs && (
        <g>
          <circle cx="31" cy="312" r="11" fill="#fff" />
          <text x="31" y="316.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4a3f8c">
            S
          </text>
        </g>
      )}
      {/* laptop, seen from behind */}
      <path d="M-43 374L-37 328Q-36 322-30 322H30Q36 322 37 328L43 374Z" fill={sitechs ? "#f4f2ee" : "#c9c7d6"} />
      <circle cx="0" cy="348" r="6" fill={sitechs ? "#a39ce0" : "#8d8a9e"} />
    </g>
  );
}

function Bubble({ x, y, delay, icon }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="team-art__bob" style={{ animationDelay: delay }}>
        <circle r="21" fill="#f4f2ee" />
        <path
          d={icon}
          transform="translate(-12 -12)"
          fill="none"
          stroke="#4a3f8c"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

const NOTES = [
  [118, 70, "#e0b15a"],
  [118, 108, "#e0654a"],
  [188, 70, "#e0b15a"],
  [262, 70, "#a39ce0"],
  [402, 70, "#5fb98a"], // the slot below stays free for the moving card
];

export default function TeamIllustration() {
  return (
    <svg
      className="team-art"
      viewBox="0 0 600 460"
      role="img"
      aria-label="Your team and people from Sitechs working together at one desk during a sprint"
    >
      <defs>
        <radialGradient id="team-glow">
          <stop offset="0" stopColor="#a39ce0" stopOpacity="0.42" />
          <stop offset="1" stopColor="#a39ce0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="330" cy="230" rx="300" ry="235" fill="url(#team-glow)" />

      {/* sprint board */}
      <rect x="96" y="16" width="408" height="144" rx="16" fill="#1c1b25" stroke="#3a374b" strokeWidth="2" />
      <g fill="#a9a6bb" fontSize="10.5" letterSpacing="1.8" fontFamily="var(--font-mono)">
        <text x="118" y="46">TO DO</text>
        <text x="262" y="46">DOING</text>
        <text x="402" y="46">DONE</text>
      </g>
      <path d="M244 34V142M384 34V142" stroke="#34323f" strokeWidth="2" />
      {NOTES.map(([x, y, color]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="56" height="30" rx="5" fill={color} />
          <path d={`M${x + 9} ${y + 11}h34M${x + 9} ${y + 20}h22`} stroke={INK} strokeOpacity="0.45" strokeWidth="3" />
        </g>
      ))}
      {/* one card travelling from Doing to Done */}
      <g className="team-art__ticket">
        <rect x="262" y="108" width="56" height="30" rx="5" fill="#f4f2ee" />
        <path d="M271 119h34M271 128h22" stroke={INK} strokeOpacity="0.45" strokeWidth="3" />
      </g>

      {/* your team */}
      <Person x={100} skin="#f1c7a5" hair="short" hairColor="#3b2a22" shirt="#4d6d7e" glasses />
      <Person x={222} skin="#b9774f" hair="long" hairColor="#1f1714" shirt="#6a6580" />

      {/* joining from Sitechs */}
      <g className="team-art__join">
        <Person x={378} skin="#8d5636" hair="curly" hairColor="#17110f" shirt="#8d84d8" headphones sitechs />
      </g>
      <g className="team-art__join team-art__join--late">
        <Person x={500} skin="#e8b48f" hair="bun" hairColor="#6b3a24" shirt="#e0654a" sitechs />
      </g>

      <Bubble x={440} y={184} delay="0s" icon="M9 7l-5 5 5 5M15 7l5 5-5 5" />
      <Bubble x={560} y={196} delay="-1.4s" icon="M4 20l4-1 11-11-3-3L5 16zM14 7l3 3" />
      <Bubble x={316} y={196} delay="-2.6s" icon="M12 3l1.9 7.1L21 12l-7.1 1.9L12 21l-1.9-7.1L3 12l7.1-1.9z" />

      {/* mug */}
      <path d="M288 352h22v14a8 8 0 01-8 8h-6a8 8 0 01-8-8zM310 356h3a6 6 0 010 12h-3" fill="#e0b15a" />

      {/* desk */}
      <rect x="20" y="372" width="560" height="16" rx="8" fill="#e9e6f5" />
      <path d="M62 388l-8 34M538 388l8 34" stroke="#6a6580" strokeWidth="9" strokeLinecap="round" />

      {/* who is who */}
      <g fontSize="14" fontWeight="600" textAnchor="middle">
        <rect x="106" y="410" width="110" height="34" rx="17" fill="#25232f" />
        <text x="161" y="432" fill="#f4f2ee">
          Your team
        </text>
        <rect x="369" y="410" width="140" height="34" rx="17" fill="#a39ce0" />
        <text x="439" y="432" fill="#0b0b0c">
          + from Sitechs
        </text>
      </g>
    </svg>
  );
}
