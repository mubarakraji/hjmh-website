import Image from "next/image";
import Link from "next/link";
import type { Service } from "../lib/services";

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      <p className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children} <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link href={`/services/${service.slug}`} className="service-card">
      <div className="service-card-image">
        <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 30vw" />
        <span className="service-card-index">0{index + 1}</span>
        <span className="service-card-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="service-card-copy">
        <h3>{service.title}</h3>
        <p>{service.cardDescription}</p>
        <span className="text-link">Learn more <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export function SiteCTA({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonHref = "/contact",
  secondaryLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="site-cta">
      <div className="container cta-content">
        <div>
          <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" /> {eyebrow}</p>
          <h2>{title}</h2>
          <p className="cta-description">{description}</p>
        </div>
        <div className="cta-actions">
          {secondaryLabel ? <Link className="cta-secondary-link" href="/contact">{secondaryLabel} <span aria-hidden="true">↗</span></Link> : null}
          <Link className="button button-gold" href={buttonHref}>{buttonLabel} <span aria-hidden="true">↗</span></Link>
        </div>
        <span className="cta-decoration" aria-hidden="true">HJMH</span>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className={`page-hero${image ? " page-hero-with-image" : ""}`}>
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {image ? (
          <div className="page-hero-image">
            <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(max-width: 800px) 90vw, 42vw" />
            <span className="page-hero-image-caption">Illustrative photography <span>·</span> Print with purpose</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
