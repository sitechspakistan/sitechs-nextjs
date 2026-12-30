// The website the crew works on: first as a rough draft, then live.
const DRAFT = {
  page: "#c4c1cd", bar: "#d3d0dc", lock: "#55525f", dot: "#8a8798", name: "#45434f", title: "#45434f",
  button: "#8a8798", box: "#aeabba", icon: "#6a6874", label: "#45434f",
};
const LIVE = {
  page: "#fbf9f5", bar: "#dcd8e6", lock: "#1f7a47", dot: "#4a3f8c", name: "#14131a", title: "#14131a",
  button: "#4a3f8c", box: "#efeaf9", icon: "#4a3f8c", label: "#14131a",
};

// How crooked the title, picture and boxes of the draft start: x, y and turn.
const CROOKED = [[4, -4, 2.5], [6, 10, -4], [-4, 6, -6], [6, -10, 5], [4, 12, -4]];

const EMPTY_ICON = "M0 2h28v24H0zM0 2l28 24M28 2L0 26";
const DRAFT_BOXES = [["Card 1", EMPTY_ICON], ["Card 2", EMPTY_ICON], ["Card 3", EMPTY_ICON]];
const LIVE_BOXES = [
  ["Prices", "M0 0h20l12 12-16 16L-2 12zM6 8a2 2 0 1 0 4 0a2 2 0 1 0-4 0"],
  ["Reviews", "M14-1l4.5 9.6 10.5 1.4-7.7 7.3 1.9 10.4L14 22.6l-9.2 5.1 1.9-10.4L-1 10l10.5-1.4z"],
  ["Visit us", "M14 29S3 19 3 10.5a11 11 0 0 1 22 0C25 19 14 29 14 29zM10.4 10.5a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0"],
];

const MissingImage = () => (
  <>
    <rect x="336" y="96" width="240" height="176" rx="14" fill="#a3a0b0" />
    <rect x="337.5" y="97.5" width="237" height="173" rx="13" fill="none" stroke="#6a6874" strokeWidth="3" strokeDasharray="10 8" />
    <g fill="none" stroke="#45434f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M444 150h-22a6 6 0 0 0-6 6v56a6 6 0 0 0 6 6h26l-10-20 14-14-12-14z" />
      <path d="M462 150h28a6 6 0 0 1 6 6v56a6 6 0 0 1-6 6h-24l-10-20 14-14-12-14z" />
    </g>
    <text x="456" y="246" textAnchor="middle" fontSize="15" fontWeight="600" fill="#45434f">image not found</text>
  </>
);

const ShopPicture = () => (
  <>
    <rect x="336" y="96" width="240" height="176" rx="14" fill="#a39ce0" />
    <circle cx="540" cy="126" r="14" fill="#f6d58a" />
    <path d="M352 272V166h208v106z" fill="#fbf9f5" />
    <path d="M344 142h224l8 30H336z" fill="#4a3f8c" />
    <path d="M336 172h40a20 14 0 0 1-40 0zM416 172h40a20 14 0 0 1-40 0zM496 172h40a20 14 0 0 1-40 0z" fill="#e3a857" />
    <path d="M376 172h40a20 14 0 0 1-40 0zM456 172h40a20 14 0 0 1-40 0zM536 172h40a20 14 0 0 1-40 0z" fill="#fff" />
    <rect x="368" y="198" width="104" height="50" rx="5" fill="#bfe3ea" />
    <path d="M384 240l24-34M400 242l24-34" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <path d="M492 272v-66a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v66z" fill="#4a3f8c" />
    <circle cx="532" cy="238" r="3.5" fill="#e3a857" />
    <path d="M352 256h128" stroke="#dcd6ee" strokeWidth="3" />
  </>
);

export default function Website({ live }) {
  const c = live ? LIVE : DRAFT;
  // The parts of the draft that the developer hammers straight.
  const piece = (i) => {
    if (live) return {};
    const [x, y, turn] = CROOKED[i];
    return { className: "hero-piece", style: { "--x": `${x}px`, "--y": `${y}px`, "--turn": `${turn}deg` } };
  };

  return (
    <svg className={live ? "hero-site__live" : undefined} viewBox="0 0 600 408">
      <rect width="600" height="408" fill={c.page} />
      <rect width="600" height="48" fill={c.bar} />
      <g transform="translate(20 15)" fill="none" stroke={c.lock} strokeWidth="2.2">
        <rect x="1.5" y="7" width="11" height="8.5" rx="1.5" />
        <path d={live ? "M4 7V4.8a3 3 0 0 1 6 0V7" : "M4 7V4.8a3 3 0 0 1 5.6-1.5"} />
      </g>
      <text className="hero-site__address" x="46" y="31" fontSize="18" fill="#14131a">{live ? "yourname.com" : "localhost:3000"}</text>

      <circle cx="32" cy="73" r="7" fill={c.dot} />
      <text x="46" y="79" fontSize="17" fontWeight="800" fill={c.name}>Your business</text>
      <g fontSize="14" fontWeight="500" fill="#55525f">
        <text x="392" y="78">Services</text>
        <text x="464" y="78">About</text>
        <text x="524" y="78">Contact</text>
      </g>

      <g {...piece(0)}>
        <text fontSize="56" fontWeight="800" letterSpacing="-2.4" fill={c.title}>
          <tspan x="22" y="146">Open for</tspan>
          <tspan x="22" y="196">business</tspan>
        </text>
      </g>
      <text x="24" y="223" fontSize="16" fill="#55525f">{live ? "Book online, any day of the week." : "Your tagline goes here"}</text>
      <rect x="24" y="236" width="116" height="38" rx="19" fill={c.button} />
      <text x="82" y="260" textAnchor="middle" fontSize="16" fontWeight="600" fill="#fff">{live ? "Book now" : "Button"}</text>

      <g {...piece(1)}>{live ? <ShopPicture /> : <MissingImage />}</g>

      {(live ? LIVE_BOXES : DRAFT_BOXES).map(([label, icon], i) => (
        <g key={label} {...piece(i + 2)}>
          <rect x={24 + i * 188} y="292" width="176" height="92" rx="12" fill={c.box} />
          <path d={icon} transform={`translate(${42 + i * 188} 308)`} fill="none" stroke={c.icon} strokeWidth="3" strokeLinejoin="round" />
          <text x={40 + i * 188} y="368" fontSize="18" fontWeight="600" fill={c.label}>{label}</text>
        </g>
      ))}
    </svg>
  );
}
