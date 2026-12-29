// What the hero scene shows, from top to bottom. The first entry is the website
// itself (drawn in HeroStage.js); each `art` is a drawing on a 300 x 204 sheet.
const INK = "#14131a";
const PLUM = "#4a3f8c";
const LILAC = "#a39ce0";

export const captions = ["What AI gives you", "What a business needs underneath", "Live, found and looked after"];

export const layers = [
  { key: "site", name: "Your website", detail: "The part AI made" },
  {
    key: "code",
    name: "Clean, fast code",
    detail: "Tidied up, quick on phones",
    art: (
      <>
        <path d="M28 44h70M44 72h120M44 100h86M28 128h50M28 156h110" stroke={PLUM} />
        <path d="M112 44h46M176 72h60M144 100h104M92 128h70" stroke="#c9833a" />
      </>
    ),
  },
  {
    key: "server",
    name: "Live server",
    detail: "Your own address, with SSL",
    art: (
      <>
        <g stroke={LILAC} strokeWidth="4">
          <rect x="28" y="30" width="244" height="40" rx="8" />
          <rect x="28" y="82" width="244" height="40" rx="8" />
          <rect x="28" y="134" width="244" height="40" rx="8" />
          <path d="M190 50h60M190 102h60M190 154h60" />
        </g>
        <path d="M50 50h.1M66 50h.1M50 102h.1M66 102h.1M50 154h.1M66 154h.1" stroke="#6ed396" strokeWidth="10" />
      </>
    ),
  },
  {
    key: "mail",
    name: "Business email",
    detail: "hello@yourname.com",
    art: <path d="M20 24l130 92L280 24M20 182l92-88M280 182l-92-88" stroke={INK} strokeWidth="6" />,
  },
  {
    key: "seo",
    name: "SEO",
    detail: "So customers can find you",
    art: (
      <>
        <g stroke={PLUM} strokeWidth="5">
          <rect x="26" y="28" width="248" height="44" rx="22" />
          <circle cx="50" cy="49" r="8" />
          <path d="M57 56l6 6" />
        </g>
        <path d="M34 100h120" stroke={PLUM} strokeWidth="10" />
        <path d="M34 122h210M34 156h90M34 176h170" stroke="#a6a2b4" strokeWidth="7" />
      </>
    ),
  },
  {
    key: "care",
    name: "Maintenance",
    detail: "Updates, backups and fixes",
    art: <path d="M212 78a68 68 0 1 0 6 46M214 40v40h-40M122 104l20 20 38-42" stroke={INK} strokeWidth="9" />,
  },
  {
    key: "ai",
    name: "AI assistant",
    detail: "Answers and books for you",
    art: (
      <>
        <path
          d="M34 34h140a12 12 0 0 1 12 12v36a12 12 0 0 1-12 12H70l-26 20V94H34a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12z"
          stroke={INK}
          strokeWidth="6"
        />
        <path
          d="M266 104H142a12 12 0 0 0-12 12v32a12 12 0 0 0 12 12h92l24 18v-18h8a12 12 0 0 0 12-12v-32a12 12 0 0 0-12-12z"
          fill={INK}
        />
        <path d="M50 64h.1M76 64h.1M102 64h.1" stroke={INK} strokeWidth="11" />
      </>
    ),
  },
];
