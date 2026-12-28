import Link from "next/link";

// Sends a reader from a topic or article to the service it relates to.
export default function ServiceCard({ service }) {
  return (
    <aside className="blog-service" data-reveal="">
      <div>
        <h2>{service.title}</h2>
        <p>{service.text}</p>
      </div>
      <Link href={service.href} className="btn btn--primary">
        {service.label}
      </Link>
    </aside>
  );
}
