import { clientLogos } from "../../../data/home";

const doubled = [...clientLogos, ...clientLogos];

export default function ClientLogos() {
  return (
    <div className="client-logos">
      <div className="eyebrow client-logos__eyebrow">Trusted by teams that ship</div>
      <div className="client-logos__mask">
        <div className="client-logos__track">
          {doubled.map((logo, i) => {
            // The second set only keeps the marquee seamless, so it is not announced twice.
            const copy = i >= clientLogos.length;
            return (
              <img
                key={`${logo.name}-${i}`}
                className="client-logos__item"
                src={logo.src}
                alt={copy ? "" : `${logo.name} logo`}
                aria-hidden={copy || undefined}
                title={logo.name}
                width={168}
                height={46}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
