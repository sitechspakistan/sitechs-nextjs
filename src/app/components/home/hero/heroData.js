// Single source of truth for the "chaos to system" hero: geometry for both
// layouts, stagger/easing config, and the copy shown on the clean node faces.

// Mobile layout is used for phones AND portrait tablets; keep in sync with the
// `@media (max-width: 767px), (orientation: portrait)` blocks in hero-chaos.css.
// Site container gutter (px) the mobile layout aligns to.
export const MOBILE_PAD = 34;

export const MOBILE_MQ = "(max-width: 767px), (orientation: portrait)";

export const LAYOUTS = {
  desktop: {
    stageW: 1440,
    stageH: 810,
    colX: [668, 924, 1180],
    rowY: [300, 392, 484],
    nodeW: 210,
    nodeH: 68,
    stagger: 0.03,
    span: 0.73,
    wobY: 4,
    wobR: 1.2,
    smooth: 0.12,
  },
  mobile: {
    // 808px reference stage + 28px so content clears our fixed-height site header.
    // colX / nodeW are recomputed from the viewport gutter (see heroController.js).
    stageW: 390,
    stageH: 836,
    colX: [46, 199],
    rowY: [400, 480, 560],
    nodeW: 145,
    nodeH: 50,
    stagger: 0.04,
    span: 0.75,
    wobY: 3,
    wobR: 1,
    smooth: 0.14,
  },
};

// c = chaos box [x, y, w, h, rotation]; s = pipeline slot [column, row]; o = stagger order.
// `m` is omitted for items that only exist on the desktop layout.
export const ITEMS = [
  {
    key: "inbox",
    icon: "mail",
    d: { c: [618, 140, 300, 150, -5], s: [0, 0], o: 0 },
    m: { c: [14, 330, 220, 118, -5], s: [0, 0], o: 0 },
    title: ["Enquiry captured", "Enquiry captured"],
    sub: ["Answered in 40s", "Answered in 40s"],
  },
  {
    key: "sticky",
    icon: "target",
    d: { c: [1000, 150, 180, 160, 8], s: [1, 0], o: 3 },
    m: { c: [238, 318, 130, 120, 8], s: [0, 1], o: 2 },
    title: ["Lead scored & routed", "Lead routed"],
    sub: ["Hot · sent to sales", "Hot · to sales"],
  },
  {
    key: "sheet",
    icon: "grid",
    d: { c: [1150, 310, 260, 170, -3], s: [2, 0], o: 6 },
    m: { c: [170, 452, 200, 112, -3], s: [0, 2], o: 4 },
    title: ["Leads sheet synced", "Sheet synced"],
    sub: ["One source of truth", "One source of truth"],
  },
  {
    key: "team",
    icon: "person",
    d: { c: [760, 330, 280, 110, 4], s: [1, 1], o: 4 },
    m: { c: [12, 470, 210, 96, 5], s: [1, 1], o: 3 },
    title: ["Owner assigned", "Owner assigned"],
    sub: ["Team pinged once", "Team pinged once"],
  },
  {
    key: "customer",
    icon: "chat",
    d: { c: [590, 520, 250, 110, -8], s: [0, 1], o: 1 },
    m: { c: [24, 576, 190, 92, -7], s: [1, 0], o: 1 },
    title: ["Chat answered", "Chat answered"],
    sub: ["Reply in under 10s", "Reply under 10s"],
  },
  {
    key: "calendar",
    icon: "bars",
    d: { c: [1080, 530, 230, 130, 6], s: [2, 2], o: 8 },
    m: { c: [200, 584, 170, 100, 6], s: [1, 2], o: 5 },
    title: ["Weekly report sent", "Report sent"],
    sub: ["Writes itself · Fri 9am", "Writes itself · Fri"],
  },
  {
    key: "invoice",
    icon: "doc",
    d: { c: [880, 600, 190, 220, -4], s: [2, 1], o: 7 },
    title: ["Invoice data extracted", ""],
    sub: ["Posted to accounts", ""],
  },
  {
    key: "note2",
    icon: "db",
    d: { c: [1225, 690, 170, 150, -10], s: [1, 2], o: 5 },
    title: ["CRM updated", ""],
    sub: ["No copy-paste", ""],
  },
  {
    key: "ticket",
    icon: "ticket",
    d: { c: [640, 735, 230, 110, 9], s: [0, 2], o: 2 },
    title: ["Ticket triaged", ""],
    sub: ["Routine · auto-resolved", ""],
  },
];

export const METRICS = [
  { d: "2 days → 11 min", m: "11 min", dl: "Enquiry response time", ml: "Reply time, was 2 days", src: ["CREATIVE TRIPLET", "CREATIVE TRIPLET"] },
  { d: "+38%", m: "+38%", dl: "Enquiry conversion", ml: "Enquiry conversion", src: ["HILLER MEDIA GROUP", "HILLER MEDIA"] },
  { d: "1 hr/day", m: "1 hr/day", dl: "Saved per agent", ml: "Saved per agent", src: ["UPFEEDS", "UPFEEDS"] },
];
