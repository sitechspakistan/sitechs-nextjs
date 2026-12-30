const Face = () => (
  <>
    <rect x="45" y="42" width="50" height="29" rx="13" fill="#14131a" />
    <g className="hero-robot__eyes">
      <rect x="56" y="49" width="7" height="11" rx="3.5" fill="#fff" />
      <rect x="77" y="49" width="7" height="11" rx="3.5" fill="#fff" />
    </g>
    <path d="M65 64q5 4 10 0" stroke="#fff" strokeWidth="2.6" />
  </>
);

const Legs = ({ shade }) =>
  [58, 82].map((x, i) => (
    <g className="hero-robot__leg" key={x}>
      <path d={`M${x} 124v32`} stroke={shade} strokeWidth="10" />
      <rect x={[43, 72][i]} y="155" width="25" height="13" rx="6.5" fill={shade} />
    </g>
  ));

const Hover = ({ shade }) => (
  <>
    <ellipse className="hero-robot__glow" cx="70" cy="160" rx="25" ry="6" fill="#6ed396" />
    <path d="M54 126h32l-8 14H62z" fill={shade} />
  </>
);

// One member of the crew. The class names are the parts teamTimeline.js moves.
export default function Robot({ color, shade, tool, head, face = <Face />, floats }) {
  return (
    <svg className="hero-robot" viewBox="0 0 140 170" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g className="hero-robot__body">
        {floats ? <Hover shade={shade} /> : <Legs shade={shade} />}
        <g className="hero-robot__left">
          <path d="M47 94L28 114" stroke={shade} strokeWidth="9" />
          <circle cx="26" cy="116" r="8" fill={color} />
        </g>
        <rect x="43" y="82" width="54" height="46" rx="17" fill={color} />
        <circle cx="68" cy="105" r="8" fill="#4a3f8c" />
        <circle cx="80" cy="96" r="3.5" fill="#4a3f8c" />
        <g className="hero-robot__right">
          <path d="M93 94l20 18" stroke={shade} strokeWidth="9" />
          {tool}
          <circle cx="115" cy="114" r="8" fill={color} />
        </g>
        <g className="hero-robot__head">
          {head}
          {face}
        </g>
      </g>
    </svg>
  );
}
