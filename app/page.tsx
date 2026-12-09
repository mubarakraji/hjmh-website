import Image from "next/image";
import type { Metadata } from "next";
import { SectionHeading, ServiceCard, SiteCTA, TemplateButton } from "./components/site-ui";
import { services } from "./lib/services";

export const metadata: Metadata = {
  title: "HJMH Innovations | Printing & Branding in Abuja",
  description:
    "Discover professional printing, production and branding solutions for individuals, businesses and organisations in Abuja.",
};

const facts = [
  { figure: "6", label: "Core services", detail: "Printing and branding for a range of needs." },
  { figure: "5", label: "Customer segments", detail: "From individuals to large organisations." },
  { figure: "3", label: "Core capabilities", detail: "Printing, production and branding." },
  { figure: "1 to bulk", label: "Print quantities", detail: "Digital printing for single copies and bulk runs." },
];

const audiences = [
  {
    title: "Individuals",
    description: "Personal printing, gifts and materials for special occasions.",
  },
  {
    title: "Small and medium-sized enterprises",
    description: "Professional stationery, promotional materials and branding to support business growth.",
  },
  {
    title: "Corporate organisations",
    description: "Consistent branded materials for communications, events and everyday operations.",
  },
  {
    title: "Government agencies",
    description: "Printing and promotional materials for institutional communications and public programmes.",
  },
  {
    title: "Large-scale clients",
    description: "Printing and branding solutions for bulk orders and extensive projects.",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="section hero-home-section">
        <div className="video-hero-home w-background-video hjmh-hero">
          <Image
            src="/images/hero-printing-press.jpg"
            alt="Colorful sheets coming off an industrial printing press"
            fill
            priority
            sizes="100vw"
            className="image-cover hjmh-hero-image"
          />
          <div className="w-layout-blockcontainer main-container w-container">
            <div className="master-hero-home hjmh-hero-layout">
              <div className="content-hero-home hjmh-hero-content template-reveal">
                <aside className="hjmh-hero-news" aria-label="HJMH Innovations">
                  <span className="hjmh-hero-news-label">HJMH Innovations</span>
                  <p>Printing, production and branding in Abuja.</p>
                </aside>
                <h1 className="text-h1 hjmh-hero-title">
                  Make your mark<span>.</span>
                </h1>
                <p className="hjmh-hero-subtitle">
                  Professional print and branding that helps your message stand out.
                </p>
                <div className="button-wrap-hero-home">
                  <TemplateButton href="/services">Explore Services</TemplateButton>
                  <TemplateButton href="/contact" secondary>
                    Start a Project
                  </TemplateButton>
                </div>
              </div>
            </div>
          </div>
          <div className="overlay-hero-home" />
        </div>
      </section>

      <section className="section features-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="wrap-about-home template-reveal">
            <div className="label-large">Printing. Production. Branding.</div>
            <h2 className="text-h3 no-margins">
              Print solutions for every scale — from an individual order to a project made for
              thousands.
            </h2>
          </div>
          <div className="features-grid hjmh-feature-grid">
            {facts.map((fact, index) => (
              <article className="feature-card hjmh-feature-card template-reveal" key={fact.label}>
                <span className="hjmh-feature-icon" aria-hidden="true">
                  {["✳", "↗", "◈", "＋"][index]}
                </span>
                <div className="text-wrap-feature-card">
                  <div className="text-h5">
                    {fact.figure === "1 to bulk" ? (
                      fact.figure
                    ) : (
                      <span data-count-up={fact.figure}>{fact.figure}</span>
                    )}
                  </div>
                  <div className="text-h6">{fact.label}</div>
                  <div className="tone-medium">{fact.detail}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section philosophy-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid phi-halves">
            <div className="left-column">
              <div className="image-wrap-column">
                <Image
                  src="/images/brand-identity.jpg"
                  alt="Printed brand materials arranged for presentation"
                  fill
                  sizes="(max-width: 767px) 100vw, 55vw"
                  className="image-cover"
                />
              </div>
              <div className="image-absolute-1 hjmh-float-photo">
                <Image
                  src="/images/stationery.jpg"
                  alt="Printed business stationery"
                  fill
                  sizes="250px"
                  className="image-cover"
                />
              </div>
              <div className="image-absolute-2 hjmh-float-photo">
                <Image
                  src="/images/merchandise.jpg"
                  alt="Branded merchandise"
                  fill
                  sizes="250px"
                  className="image-cover"
                />
              </div>
            </div>
            <div className="content-column template-reveal">
              <div className="label-master">
                <div className="label-small">Who We Are</div>
              </div>
              <div className="heading-column">
                <h2 className="text-h2 no-margins">
                  Bringing your ideas to life through print.
                </h2>
                <p>
                  HJMH Innovations Limited is an Abuja-based printing, production and branding
                  company providing reliable print solutions for individuals, businesses and
                  organisations. We combine quality, attention to detail and innovation to produce
                  materials that communicate your message and strengthen your brand identity.
                </p>
              </div>
              <TemplateButton href="/about">More About Us</TemplateButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section team-section hjmh-home-services-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <SectionHeading
            eyebrow="What We Do"
            title="Everything your brand needs in print."
            description="Discover printing and branding solutions tailored to your everyday needs, business requirements and large-scale projects."
          />
          <div className="hjmh-service-grid">
            {services.slice(0, 3).map((service) => (
              <ServiceCard service={service} key={service.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section about-story-section hjmh-home-story-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid story-halves hjmh-home-story-grid">
            <figure className="hjmh-home-story-figure">
              <div className="hjmh-home-story-image">
                <Image
                  src="/images/about-print-studio.jpg"
                  alt="A print operator working at a press"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1100px) 90vw, 650px"
                  className="image-cover"
                />
              </div>
            </figure>
            <div className="hjmh-home-story-copy template-reveal">
              <div className="label-large">Printing · Production · Branding</div>
              <h2>Print that makes your message stand out.</h2>
              <p>
                Explore print and branding solutions designed to help your message make its
                mark.
              </p>
              <TemplateButton href="/services">Explore our services</TemplateButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-description-section hjmh-difference-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="headline-program-carousel hjmh-difference-heading template-reveal">
            <div className="heading-program-carousel">
              <div className="label-large">The HJMH Difference</div>
              <h2 className="no-margins">More than print. A lasting impression.</h2>
            </div>
            <p className="text-large tone-medium max-w-[500px]">
              Quality, reliability and innovation are built into the way we work.
            </p>
          </div>
          <div className="hjmh-difference-cards">
            {[
              {
                title: "Quality you can see",
                detail:
                  "We focus on producing materials to a high standard, with attention to the details that make your brand stand out.",
                symbol: "✳",
              },
              {
                title: "Reliability you can trust",
                detail:
                  "From small orders to large-scale projects, we are committed to consistent results and dependable delivery.",
                symbol: "↗",
              },
              {
                title: "Innovative solutions",
                detail:
                  "We approach every requirement with a focus on practical solutions, visibility and growth.",
                symbol: "◈",
              },
            ].map((value) => (
              <article className="hjmh-difference-card template-reveal" key={value.title}>
                <div className="hjmh-difference-card-meta">
                  <span className="hjmh-difference-symbol" aria-hidden="true">
                    {value.symbol}
                  </span>
                </div>
                <div>
                  <h3 className="text-h5">{value.title}</h3>
                  <p>{value.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Print solutions for every scale."
            description="We support customers at every scale with solutions suited to their needs."
          />
          <div className="hjmh-audience-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience) => (
              <article className="hjmh-goal-card template-reveal" key={audience.title}>
                <h3 className="text-h5">{audience.title}</h3>
                <p className="tone-medium">{audience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteCTA
        className="hjmh-home-cta-section"
        title="Let's bring your next idea to print."
        description="Tell us what you need, and we'll help you find the right print or branding solution."
        buttonLabel="Contact Us"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </main>
  );
}
