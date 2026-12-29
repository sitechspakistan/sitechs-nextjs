import { captions, layers } from "./heroLayers";

const Padlock = ({ closed }) => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1.5" y="7" width="11" height="7.5" rx="1.5" />
    <path d={closed ? "M4 7V4.8a3 3 0 0 1 6 0V7" : "M4 7V4.8a3 3 0 0 1 5.6-1.5"} />
  </svg>
);

// A small drawing of a website in a browser window: the draft, or the live one.
function SitePreview({ address, live }) {
  return (
    <div className={`hero-site__page${live ? " hero-site__page--live" : ""}`}>
      <div className="hero-site__bar">
        <Padlock closed={live} />
        {address}
      </div>
      <div className="hero-site__body">
        <div className="hero-site__nav">
          <i />
          <i />
          <i />
        </div>
        <b>Your business</b>
        <div className="hero-site__boxes">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

// The scene as it looks before any scrolling. heroTimeline.js moves it.
export default function HeroStage() {
  return (
    <div className="hero-stage">
      <div className="hero-stage__captions">
        {captions.map((caption) => (
          <p key={caption}>{caption}</p>
        ))}
      </div>

      <div aria-hidden="true">
        {layers.map(
          ({ key, art }) =>
            art && (
              <div className={`hero-layer hero-layer--${key}`} key={key}>
                <svg viewBox="0 0 300 204" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                  {art}
                </svg>
              </div>
            )
        )}
        <div className="hero-site">
          <div className="hero-site__turn">
            <SitePreview address="localhost:3000" />
            <SitePreview address="yourname.com" live />
          </div>
        </div>
      </div>

      <ul className="hero-labels" aria-label="What we add underneath your website">
        {layers.map(({ key, name, detail }) => (
          <li key={key}>
            <strong>{name}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <div className="hero-cards" aria-hidden="true">
        <div className="hero-card hero-card--care">Updated and backed up</div>
        <div className="hero-card hero-card--search">
          <span>your service near me</span>
          <strong>Your business</strong>
        </div>
        <div className="hero-card hero-card--mail">
          <span>New enquiry</span>
          <strong>hello@yourname.com</strong>
        </div>
        <div className="hero-card hero-card--chat">Hi! Want me to book you in for Tuesday?</div>
      </div>

      <p className="hero-stage__hint" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 2v11M3.5 8.5L8 13l4.5-4.5" />
        </svg>
        Scroll to look underneath
      </p>
    </div>
  );
}
