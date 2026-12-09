import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading, ServiceCard, SiteCTA, TemplateButton } from "../components/site-ui";
import { services } from "../lib/services";

export const metadata: Metadata = {
  title: "Printing & Branding Services",
  description:
    "Explore digital printing, large-format printing, signage, corporate stationery, branded merchandise and promotional materials.",
};

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We provide digital printing, large-format printing, corporate stationery, signage, branded merchandise and promotional materials.",
  },
  {
    question: "Can I place a small or bulk print order?",
    answer:
      "Our digital printing service accommodates quantities ranging from a single copy to bulk runs. Contact us to discuss quantities for other services.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "Pricing depends on the product, quantity, size and specifications. Contact us to discuss your requirements.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We work with individuals, small businesses, corporate organisations, government agencies and larger projects.",
  },
  {
    question: "How do I get started?",
    answer:
      "Tell us what you need, the quantity and size, share any available artwork, and include your preferred completion date.",
  },
];

export default function ServicesPage() {
  return (
    <main className="hjmh-services-page">
      <PageHero
        illustration="scribble"
        eyebrow="Printing · Production · Branding"
        title="Bring it to print."
        description="From everyday print to large-format displays, find the right way to bring your message to life."
        actions={
          <>
            <TemplateButton href="#services">Explore Services</TemplateButton>
            <TemplateButton href="/contact" secondary>
              Start a Project
            </TemplateButton>
          </>
        }
      />

      <section className="section team-section hjmh-services-list-section" id="services">
        <div className="w-layout-blockcontainer main-container w-container">
          <SectionHeading
            eyebrow="What We Do"
            title="Everything your brand needs in print."
            description="Discover printing and branding solutions tailored to your everyday needs, business requirements and large-scale projects."
          />
          <div className="hjmh-service-grid">
            {services.map((service) => (
              <ServiceCard service={service} key={service.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid faq-grid">
            <div className="template-reveal">
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="A few helpful answers."
                description="Still have questions? Get in touch and tell us what you are planning."
              />
              <Link href="/contact" className="cta-tertiary w-inline-block">
                <span>Get in Touch</span>
                <span aria-hidden="true"> ↗</span>
              </Link>
            </div>
            <div className="hjmh-faq-list">
              {faqs.map((faq) => (
                <details className="hjmh-faq" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteCTA
        title="Let's find the right print solution."
        description="Tell us what you are planning and we can help you explore suitable options."
        buttonLabel="Talk About Your Project"
      />
    </main>
  );
}
