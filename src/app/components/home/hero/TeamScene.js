import Robot from "./Robot";
import Website from "./Website";
import { crew } from "./crew";

const captions = [
  "What AI gives you",
  "Our developer fixes the code",
  "Our server engineer puts it live",
  "Business email gets set up",
  "SEO helps people find it",
  "Maintenance keeps it running",
  "AI answers your customers",
  "Live, found and looked after",
];

// Everything in the scene, drawn as its first moment. teamTimeline.js plays it.
export default function TeamScene() {
  return (
    <>
      <ol className="hero-captions">
        {captions.map((caption) => (
          <li key={caption}>{caption}</li>
        ))}
      </ol>

      {/* Drawing only, so search engines should not quote the words in it. */}
      <div className="hero-scene" aria-hidden="true" data-nosnippet="">
        <div className="hero-floor" />
        <div className="hero-posts" />
        <div className="hero-site">
          <Website />
          <Website live />
        </div>

        <div className="hero-card hero-card--care">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M3 7.4l2.7 2.7L11 4.4" />
          </svg>
          Backed up
        </div>
        <div className="hero-card hero-card--search">
          <span>your service near me</span>
          <strong>Your business</strong>
        </div>
        <div className="hero-card hero-card--mail">
          <span>New enquiry</span>
          <strong>hello@yourname.com</strong>
        </div>
        <div className="hero-card hero-card--chat">Hi! Want me to book you in for Tuesday?</div>

        <div>
          {crew.map(({ role, ...look }) => (
            <div className="hero-crew" key={role}>
              <Robot {...look} />
              <span>{role}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
