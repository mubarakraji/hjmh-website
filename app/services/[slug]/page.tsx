import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteCTA, TemplateButton } from "../../components/site-ui";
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
  const productList = service.products ?? service.suitableFor;

  return (
    <main>
      <section className="section hero-article-section hjmh-service-hero">
        <Image
          src={service.heroImage}
          alt={service.heroImageAlt}
          fill
          preload
          sizes="100vw"
          className="image-cover hjmh-service-hero-image"
        />
        <div className="hjmh-service-hero-overlay" aria-hidden="true" />
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="headline-hero hjmh-service-hero-copy template-reveal">
            <div className="label-master">
              <div className="label-small">{service.title}</div>
            </div>
            <h1 className="text-h1">{service.headline}</h1>
            <p className="text-large text-wrap-hero tone-medium">{service.summary}</p>
            <TemplateButton href="/contact">Discuss Your Project</TemplateButton>
          </div>
        </div>
      </section>

      <section className="section program-image-section hjmh-service-intro-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="hjmh-service-feature-grid">
            <figure className="hjmh-service-feature-visual template-reveal">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 767px) 100vw, 55vw"
                className="image-cover"
              />
            </figure>
            <div className="hjmh-service-feature-copy template-reveal">
              <div className="label-master">
                <div className="label-small">Service Overview</div>
              </div>
              <h2 className="text-h3">{service.overviewHeading}</h2>
              <p className="text-large">{service.overview}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section program-body-section hjmh-service-offerings-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="hjmh-service-offerings">
            <div className="headline-program-carousel template-reveal hjmh-service-offerings-heading">
              <div className="heading-program-carousel">
                <div className="label-large">{service.offeringsLabel}</div>
                <h2 className="no-margins">{service.offeringsHeading}</h2>
              </div>
              <p className="text-large max-w-[500px] tone-medium">{service.offeringsDescription}</p>
            </div>
            <div className="hjmh-product-list">
              {productList.map((product, index) => (
                <div className="hjmh-product-item template-reveal" key={product}>
                  <span className="hjmh-product-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-body-bold">{product}</span>
                </div>
              ))}
            </div>
            {service.products ? (
              <div className="mt-8 template-reveal">
                <h3 className="text-h5">Suitable for</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.suitableFor.map((application) => (
                    <span className="hjmh-application-pill" key={application}>
                      {application}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section blog-carousel-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="headline-program-carousel template-reveal">
            <div className="heading-program-carousel">
              <div className="label-large">Keep Exploring</div>
              <h2 className="no-margins">Related services</h2>
            </div>
          </div>
          <div className="hjmh-related-grid">
            {relatedServices.map((related) => (
              <Link
                className="hjmh-related-link"
                href={`/services/${related.slug}`}
                key={related.slug}
              >
                <span className="hjmh-related-copy">
                  <span className="label-small tone-medium">Explore Service</span>
                  <span className="text-h5">{related.title}</span>
                  <span className="text-small tone-medium">{related.cardDescription}</span>
                </span>
                <span className="hjmh-related-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteCTA
        title="Have a project in mind?"
        description={service.contactPrompt}
        buttonLabel="Contact Us"
        className="hjmh-service-cta-section"
      />
    </main>
  );
}
