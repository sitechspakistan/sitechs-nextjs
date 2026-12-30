// The six robots in the hero scene, in the order they arrive. Each one shares
// the same body (Robot.js) and brings its own colours, tool and head.

const Antenna = () => (
  <>
    <path d="M70 30V16" stroke="#dcd8e6" strokeWidth="4" />
    <circle cx="70" cy="11" r="8" fill="#a39ce0" />
    <circle cx="83" cy="3" r="3.5" fill="#f6f3ed" />
  </>
);

const RoundEyes = () => (
  <>
    <rect x="43" y="42" width="54" height="30" rx="13" fill="#14131a" />
    <g className="hero-robot__eyes">
      <circle cx="59" cy="55" r="8" fill="#fff" />
      <circle cx="81" cy="55" r="8" fill="#fff" />
      <circle cx="61" cy="55" r="3.6" fill="#14131a" />
      <circle cx="83" cy="55" r="3.6" fill="#14131a" />
    </g>
  </>
);

export const crew = [
  {
    role: "Developer",
    color: "#f6f3ed",
    shade: "#b9b3a6",
    tool: (
      <>
        <path d="M116 122l6-56" stroke="#a8752f" strokeWidth="7" />
        <rect x="99" y="48" width="48" height="22" rx="6" fill="#e3a857" transform="rotate(6 123 59)" />
      </>
    ),
    head: (
      <>
        <Antenna />
        <rect x="34" y="28" width="72" height="50" rx="20" fill="#f6f3ed" />
        <path d="M34 50a36 30 0 0 1 72 0" stroke="#4a3f8c" strokeWidth="7" />
        <rect x="26" y="44" width="14" height="24" rx="7" fill="#4a3f8c" />
        <rect x="100" y="44" width="14" height="24" rx="7" fill="#4a3f8c" />
      </>
    ),
  },
  {
    role: "Server setup",
    color: "#e3a857",
    shade: "#a8752f",
    tool: (
      <>
        <path d="M115 116c30 6 34 30 14 52M109 80V66M121 80V66" stroke="#f6f3ed" strokeWidth="5" />
        <path d="M101 80h28v12a14 14 0 0 1-28 0z" fill="#f6f3ed" />
        <path d="M115 104v10" stroke="#f6f3ed" strokeWidth="7" />
      </>
    ),
    head: (
      <>
        <rect x="34" y="30" width="72" height="48" rx="11" fill="#e3a857" />
        <path d="M38 32a32 27 0 0 1 64 0z" fill="#f6d02f" />
        <path d="M30 33h80" stroke="#f6d02f" strokeWidth="8" />
        <path d="M70 7v22" stroke="#c9a31a" strokeWidth="7" />
      </>
    ),
  },
  {
    role: "Email setup",
    color: "#f08a6b",
    shade: "#b4563a",
    tool: (
      <g className="hero-robot__letter">
        <rect x="94" y="80" width="50" height="34" rx="5" fill="#fff" />
        <path d="M96 84l23 17 23-17" stroke="#4a3f8c" strokeWidth="4" />
      </g>
    ),
    head: (
      <>
        <path d="M70 26V8" stroke="#dcd8e6" strokeWidth="4" />
        <g className="hero-robot__propeller">
          <ellipse cx="50" cy="7" rx="21" ry="5" fill="#dcd8e6" />
          <ellipse cx="90" cy="7" rx="21" ry="5" fill="#dcd8e6" />
        </g>
        <rect x="33" y="26" width="74" height="52" rx="26" fill="#f08a6b" />
        <path d="M38 38a34 22 0 0 1 64 0z" fill="#4a3f8c" />
        <path d="M36 39h50" stroke="#322a63" strokeWidth="7" />
      </>
    ),
  },
  {
    role: "SEO",
    color: "#8cc4ea",
    shade: "#4f87ad",
    tool: (
      <>
        <path d="M115 118l5-18" stroke="#4a3f8c" strokeWidth="9" />
        <circle cx="126" cy="78" r="21" fill="#dff1fb" fillOpacity=".55" stroke="#f6f3ed" strokeWidth="7" />
        <path d="M114 74a13 13 0 0 1 10-9" stroke="#fff" strokeWidth="4" />
      </>
    ),
    head: (
      <>
        <Antenna />
        <path d="M36 46a34 22 0 0 1 68 0v18a14 14 0 0 1-14 14H50a14 14 0 0 1-14-14z" fill="#8cc4ea" />
      </>
    ),
    face: <RoundEyes />,
  },
  {
    role: "Maintenance",
    color: "#6ed396",
    shade: "#3f9562",
    tool: (
      <>
        <path d="M114 120l7-34" stroke="#dcd8e6" strokeWidth="10" />
        <path d="M112 62a14 14 0 1 0 24 3" stroke="#dcd8e6" strokeWidth="9" />
      </>
    ),
    head: (
      <>
        <Antenna />
        <rect x="30" y="30" width="80" height="48" rx="16" fill="#6ed396" />
        <rect x="22" y="44" width="10" height="20" rx="5" fill="#3f9562" />
        <rect x="108" y="44" width="10" height="20" rx="5" fill="#3f9562" />
      </>
    ),
  },
  {
    role: "AI engineer",
    color: "#a39ce0",
    shade: "#6d65ad",
    floats: true,
    head: (
      <>
        <Antenna />
        <circle cx="70" cy="54" r="29" fill="#a39ce0" />
        <path d="M41 54a29 29 0 0 1 58 0" stroke="#f6f3ed" strokeWidth="5" />
        <rect x="33" y="46" width="12" height="20" rx="6" fill="#f6f3ed" />
        <rect x="95" y="46" width="12" height="20" rx="6" fill="#f6f3ed" />
        <path d="M101 66c0 10-8 14-18 14" stroke="#f6f3ed" strokeWidth="4" />
      </>
    ),
  },
];
