import Image from "next/image";
import Link from "next/link";
import Arrow from "../Arrow";
import { clientLogos } from "../../../data/home";

// Gives every logo about the same visual weight, whether it is wide or tall.
const LOGO_AREA = 9600;
const MAX_HEIGHT = 94;

function displaySize({ width, height }) {
  const ratio = width / height;
  const shown = Math.min(MAX_HEIGHT, Math.sqrt(LOGO_AREA / ratio));
  return { width: Math.round(shown * ratio), height: Math.round(shown) };
}

export default function ClientLogos() {
  return (
    <section className="client-logos" aria-labelledby="client-logos-title">
      <div className="client-logos__panel">
        <div className="client-logos__intro">
          <h2 id="client-logos-title">Trusted by teams that ship</h2>
          <Link href="/case-studies">
            See the work <Arrow />
          </Link>
        </div>
        <ul>
          {clientLogos.map((logo) => (
            <li key={logo.name}>
              <Image src={logo.src} alt={`${logo.name} logo`} {...displaySize(logo)} className={logo.pale ? "client-logos__pale" : undefined} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
