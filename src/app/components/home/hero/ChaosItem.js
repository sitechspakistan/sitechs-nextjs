import { ITEMS } from "./heroData";

const ICONS = {
  mail: (
    <>
      <rect x="2" y="4" width="14" height="10" rx="2" />
      <path d="M2.5 5l6.5 5 6.5-5" />
    </>
  ),
  target: (
    <>
      <circle cx="9" cy="9" r="6.5" />
      <circle cx="9" cy="9" r="3" />
    </>
  ),
  grid: (
    <>
      <rect x="2.5" y="2.5" width="13" height="13" rx="2" />
      <path d="M2.5 7h13M2.5 11h13M7 2.5v13" />
    </>
  ),
  person: (
    <>
      <circle cx="9" cy="6" r="3" />
      <path d="M3 16c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" />
    </>
  ),
  chat: <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5v6A1.5 1.5 0 0 1 13.5 12H7l-4 3z" />,
  bars: <path d="M3 15V9M7.5 15V4M12 15v-7M2 15.5h14" />,
  doc: (
    <>
      <path d="M4 2h7l3 3v11H4z" />
      <path d="M11 2v3h3M6.5 9h5M6.5 12h5" />
    </>
  ),
  db: (
    <>
      <ellipse cx="9" cy="4.5" rx="6" ry="2.5" />
      <path d="M3 4.5v9c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-9M3 9c0 1.4 2.7 2.5 6 2.5S15 10.4 15 9" />
    </>
  ),
  ticket: <path d="M2 6a2 2 0 0 0 0 4v3h14v-3a2 2 0 0 1 0-4V3H2z" />,
};

// The "real-world" faces. All sizes live in hero-chaos.css so the same markup
// serves the desktop and mobile layouts.
function Messy({ kind }) {
  switch (kind) {
    case "inbox":
      return (
        <div className="ch-m mf mf--inbox">
          <div className="mf__box">
            <div className="mf__row">
              <b>Inbox</b>
              <span className="mf__badge">47 unread</span>
            </div>
            <div className="mf__line mf__line--bold">Re: Re: Fwd: quote for 40 units?</div>
            <div className="mf__line mf__line--bold">Following up (3rd time)</div>
            <div className="mf__line mf__line--soft">Are you open on Saturday?</div>
          </div>
        </div>
      );
    case "sticky":
      return (
        <div className="ch-m mf mf--sticky">
          <span className="mf__tape" aria-hidden="true" />
          <p>call back Mike?? before Tue!!</p>
        </div>
      );
    case "sheet":
      return (
        <div className="ch-m mf mf--sheet">
          <div className="mf__box">
            <div className="mf__file">Leads_FINAL_v7 (2).xlsx</div>
            <div className="mf__cells">
              <span className="mf__cell mf__cell--head">Name</span>
              <span className="mf__cell mf__cell--head">Status</span>
              <span className="mf__cell mf__cell--head">Owner</span>
              <span className="mf__cell">S. Miller</span>
              <span className="mf__cell mf__cell--warn">??</span>
              <span className="mf__cell">—</span>
              <span className="mf__cell">M. Johnson</span>
              <span className="mf__cell mf__cell--err">#REF!</span>
              <span className="mf__cell">Emily</span>
              <span className="mf__cell mf__cell--extra">J. Lee</span>
              <span className="mf__cell mf__cell--extra">dup?</span>
              <span className="mf__cell mf__cell--extra">—</span>
            </div>
          </div>
        </div>
      );
    case "team":
      return (
        <div className="ch-m mf mf--team">
          <div className="mf__box">
            <span className="mf__avatar" aria-hidden="true">EC</span>
            <span className="mf__col">
              <span className="mf__who">
                Emily · ops <span className="mf__time">10:42</span>
              </span>
              <span className="mf__msg">@channel who is replying to Monday&apos;s enquiry??</span>
              <span className="mf__meta">12 replies · no owner</span>
            </span>
          </div>
        </div>
      );
    case "customer":
      return (
        <div className="ch-m mf mf--customer">
          <div className="mf__box">
            <span className="mf__who">+1 555 · customer</span>
            <span className="mf__msg">Hi, are you open today? Need a quote.</span>
            <span className="mf__meta">Seen · no reply · 2 days</span>
          </div>
        </div>
      );
    case "calendar":
      return (
        <div className="ch-m mf mf--calendar">
          <div className="mf__box">
            <span className="mf__when">FRI · 4:00 – 7:00 PM</span>
            <span className="mf__what">Rebuild weekly report (again)</span>
            <span className="mf__meta mf__meta--extra">Repeats every week</span>
          </div>
        </div>
      );
    case "invoice":
      return (
        <div className="ch-m mf mf--invoice">
          <div className="mf__box">
            <b>INVOICE</b>
            <span className="mf__file-name">INV-0193.pdf</span>
            <span className="mf__bar mf__bar--a" aria-hidden="true" />
            <span className="mf__bar mf__bar--b" aria-hidden="true" />
            <span className="mf__bar mf__bar--c" aria-hidden="true" />
            <span className="mf__total">Total: [AMOUNT]</span>
            <span className="mf__stamp">NEEDS MANUAL ENTRY</span>
          </div>
        </div>
      );
    case "note2":
      return (
        <div className="ch-m mf mf--note2">
          <p>copy leads → CRM (every. single. morning)</p>
        </div>
      );
    default:
      return (
        <div className="ch-m mf mf--ticket">
          <div className="mf__box">
            <span className="mf__id">TICKET #2231</span>
            <span className="mf__what">Password reset, please</span>
            <span className="mf__tag">Open · 3 days · unassigned</span>
          </div>
        </div>
      );
  }
}

const cv = (c) => ({ x: `${c[0]}px`, y: `${c[1]}px`, w: `${c[2]}px`, h: `${c[3]}px`, r: `${c[4]}deg` });

export default function ChaosItem({ index }) {
  const item = ITEMS[index];
  const d = cv(item.d.c);
  const m = item.m ? cv(item.m.c) : null;
  const style = {
    "--dx": d.x,
    "--dy": d.y,
    "--dw": d.w,
    "--dh": d.h,
    "--dr": d.r,
    "--z": 10 + index,
    ...(m && { "--mx": m.x, "--my": m.y, "--mw": m.w, "--mh": m.h, "--mr": m.r }),
  };

  return (
    <div className={`ch-item${m ? "" : " ch-item--desk"}`} data-i={index} style={style}>
      <Messy kind={item.key} />
      <div className="ch-c">
        <span className="ch-ic" aria-hidden="true">
          <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {ICONS[item.icon]}
          </svg>
        </span>
        <span className="ch-ct">
          <b>
            <span className="d-only">{item.title[0]}</span>
            {item.title[1] && <span className="m-only">{item.title[1]}</span>}
          </b>
          <small>
            <span className="d-only">{item.sub[0]}</span>
            {item.sub[1] && <span className="m-only">{item.sub[1]}</span>}
          </small>
        </span>
      </div>
    </div>
  );
}
