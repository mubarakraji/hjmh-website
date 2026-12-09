import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading, SiteCTA } from "../components/site-ui";

export const metadata: Metadata = {
  title: { absolute: "About Us | HJMH Innovations Limited" },
  description:
    "Meet HJMH Innovations, an Abuja-based printing, production and branding company serving individuals, businesses and organisations.",
};

const principles = [
  {
    title: "Quality in the details",
    description:
      "Careful attention to the materials, print and finishing that help every message look its best.",
  },
  {
    title: "Reliability throughout",
    description:
      "Clear communication and considered support from the first brief through production.",
  },
  {
    title: "Solutions that fit",
    description:
      "Print options shaped around the message, quantity and audience—not a one-size-fits-all answer.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the brief",
    description: "We begin with what you need to say and who you need to reach.",
  },
  {
    number: "02",
    title: "Plan the right format",
    description: "We consider the format, quantity and finish that suit the project.",
  },
  {
    number: "03",
    title: "Bring it to print",
    description: "We turn the agreed direction into finished print and branded materials.",
  },
];

export default function AboutPage() {
  return (
    <main className="hjmh-about-page">
      <PageHero
        title="Print with purpose."
        description="Print, production and branding in Abuja."
      />

      <section className="section about-story-section hjmh-about-story-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="hjmh-about-story-grid">
            <div className="hjmh-about-story-copy">
              <p className="hjmh-about-section-label">Who We Are</p>
              <h2>Print, production and branding for every scale.</h2>
              <p>
                HJMH Innovations Limited is an Abuja-based print and branding company working
                with individuals, businesses and organisations.
              </p>
              <p>
                From personal orders to larger projects, we help customers find practical ways
                to bring their message to life through print—from business stationery and
                promotional materials to signage and branded merchandise.
              </p>
              <Link className="hjmh-about-text-link" href="/services">
                See what we do <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="hjmh-about-story-media">
              <figure className="hjmh-about-story-photo hjmh-about-story-photo-main">
                <Image
                  src="/images/about-print-studio.jpg"
                  alt="A printmaker working at a press in a bright studio"
                  fill
                  sizes="(max-width: 767px) 100vw, 45vw"
                  className="image-cover"
                />
              </figure>
              <figure className="hjmh-about-story-photo hjmh-about-story-photo-secondary">
                <Image
                  src="/images/about-printing-press.jpg"
                  alt="A traditional printing press in a creative studio"
                  fill
                  sizes="(max-width: 767px) 40vw, 20vw"
                  className="image-cover"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section cards-about-section hjmh-about-approach-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <SectionHeading
            eyebrow="Our Approach"
            title="Good work starts with understanding what you need."
            description="Every project has a purpose. We focus on the message, audience and intended use to help shape a print solution that fits."
            className="hjmh-about-approach-heading"
          />
          <ol className="hjmh-about-steps">
            {approach.map((step) => (
              <li key={step.number}>
                <span className="hjmh-about-step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section hjmh-about-principles-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <SectionHeading
            eyebrow="What You Can Expect"
            title="Good principles. Stronger print."
            description="The standards we bring to each brief, each decision and every finished piece."
            className="hjmh-about-principles-heading"
          />
          <div className="hjmh-about-principles-grid">
            {principles.map((principle) => (
              <article className="hjmh-about-principle-card" key={principle.title}>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteCTA
        title="Let's make your next project count."
        description="Tell us what you need and we’ll help you find the right print or branding solution."
        buttonLabel="Explore Services"
        buttonHref="/services"
        secondaryLabel="Talk About Your Project"
        secondaryHref="/contact"
        className="hjmh-about-cta-section"
      />
    </main>
  );
}
