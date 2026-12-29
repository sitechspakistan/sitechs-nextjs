import Link from "next/link";
import Arrow from "../components/Arrow";
import { CookieSettingsButton } from "../components/CookieConsent";
import { WORKING_HOURS, pages } from "../../data/seo";

const UPWORK_URL = "https://www.upwork.com/agencies/sitechs/";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Sitechsofficial",
    icon: <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.4v3.2h2.8V22z" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/sitechspakistan",
    icon: (
      <path d="M4.98 3.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-1.95 3.75-1.95 4 0 4.75 2.65 4.75 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-1.97 1.3-1.97 2.7V21h-4z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sitechs.official/",
    icon: (
      <path
        fillRule="evenodd"
        d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"
      />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <img src="/assets/images/logo/sitechs-logo-light.svg" alt="Sitechs" className="site-footer__logo" />
          <p className="site-footer__tagline">
            AI automation and development agency, working worldwide.
          </p>
        </div>

        <div>
          <div className="site-footer__heading">Company</div>
          <div className="site-footer__links">
            <Link href="/case-studies">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/hire">Hire Talent</Link>
            <Link href="/#engage">Engagements</Link>
            <Link href="/blog">Blog</Link>
          </div>
        </div>

        <div>
          <div className="site-footer__heading">Office</div>
          <div className="site-footer__office">
            B-238, Block 6
            <br />
            Gulshan-e-Iqbal, Karachi
            <br />
            +92 342 3543100
            <br />
            info@sitechs.co
          </div>
          <p className="site-footer__hours">
            <strong>Working hours</strong>
            {WORKING_HOURS}
          </p>
        </div>

        <div>
          <div className="site-footer__heading">Elsewhere</div>
          <div className="site-footer__links">
            <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer">
              Hire us on Upwork&nbsp;<Arrow />
            </a>
          </div>
          <div className="site-footer__socials">
            {SOCIALS.map(({ label, href, icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Sitechs on ${label}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer__bottom-wrap">
        <div className="site-footer__bottom">
          <span>© Sitechs 2026. All rights reserved.</span>
          <nav className="site-footer__legal" aria-label="Policies">
            {[pages.privacy, pages.terms, pages.cookies, pages.gdpr].map(({ path, heading }) => (
              <Link href={path} key={path}>
                {heading}
              </Link>
            ))}
            <CookieSettingsButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
