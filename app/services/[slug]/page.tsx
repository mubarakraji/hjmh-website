import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLink, SiteCTA } from "../../components/site-ui";
import { getService, services } from "../../lib/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const relatedServices = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((relatedService) => relatedService !== undefined);

  return (
    <main>
      <section className="service-detail-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{service.title}</span>
          </nav>
          <div className="service-detail-grid">
            <div className="service-detail-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> {service.title}</p>
              <h1>{service.headline}</h1>
              <p className="service-detail-summary">{service.summary}</p>
              <Link className="button button-primary" href="/contact">Contact us <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="service-detail-image">
              <Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 800px) 90vw, 48vw" />
              <span className="image-tag">Illustrative photography</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-overview">
        <div className="container service-overview-grid">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> The service</p>
            <h2>Print that works as hard as your idea.</h2>
          </div>
          <div>
            <p>{service.overview}</p>
            <p className="service-contact-prompt">{service.contactPrompt}</p>
          </div>
        </div>
      </section>

      <section className="section service-products">
        <div className="container">
          <div className="service-products-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> {service.products ? "Product range" : "Suitable for"}</p>
              <h2>{service.products ? "Made for the way you work." : "Print for every kind of need."}</h2>
            </div>
            <p>Practical print solutions, tailored to your requirements.</p>
          </div>
          <div className="product-list">
            {(service.products ?? service.suitableFor).map((product, index) => (
              <article className="product-item" key={product}>
                <span>0{index + 1}</span>
                <h3>{product}</h3>
                <span className="product-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
          {service.products ? (
            <div className="suitable-row">
              <h3>Suitable for</h3>
              <div>{service.suitableFor.map((application) => <span className="application-pill" key={application}>{application}</span>)}</div>
            </div>
          ) : null}
          <p className="image-disclaimer-copy">Photography is illustrative and does not represent a completed HJMH client project.</p>
        </div>
      </section>

      <section className="related-section">
        <div className="container related-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Keep exploring</p>
            <h2>Related services</h2>
          </div>
          <div className="related-links">
            {relatedServices.map((related) => (
              <ArrowLink href={`/services/${related.slug}`} key={related.slug}>{related.title}</ArrowLink>
            ))}
          </div>
        </div>
      </section>

      <SiteCTA
        eyebrow="Ready when you are"
        title="Have a project in mind?"
        description={service.contactPrompt}
        buttonLabel="Contact us"
      />
    </main>
  );
}
