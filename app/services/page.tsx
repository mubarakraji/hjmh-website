import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading, ServiceCard, SiteCTA } from "../components/site-ui";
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
    question: "Do you work with corporate organisations and government agencies?",
    answer:
      "Yes. Our services cater to individuals, SMEs, corporate organisations, government agencies and large-scale clients.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "Pricing depends on the product, quantity, size and specifications. Contact us to discuss your requirements.",
  },
  {
    question: "How long will my order take?",
    answer:
      "Share your requirements and preferred completion date when contacting us so that the expected timeline can be discussed.",
  },
  {
    question: "Where are you located?",
    answer: "Suite B1, SHM Complex, Mabushi, Abuja, Nigeria.",
  },
];

const goals = [
  {
    title: "Build a professional business identity",
    services: [
      { title: "Corporate Stationery", href: "/services/corporate-stationery" },
      { title: "Signage", href: "/services/signage" },
    ],
  },
  {
    title: "Promote a product or event",
    services: [
      { title: "Promotional Materials", href: "/services/promotional-materials" },
      { title: "Large-Format Printing", href: "/services/large-format-printing" },
    ],
  },
  {
    title: "Create memorable gifts",
    services: [{ title: "Branded Merchandise", href: "/services/branded-merchandise" }],
  },
  {
    title: "Print everyday materials",
    services: [{ title: "Digital Printing", href: "/services/digital-printing" }],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Print solutions, made for you"
        title="Everything your brand needs in print."
        description="From everyday printing to large-format displays and branded merchandise, we provide solutions to help you communicate, promote and present your brand professionally."
        image="/images/large-format.jpg"
        imageAlt="A large-format print display being produced"
      />

      <section className="section section-services">
        <div className="container">
          <SectionHeading
            eyebrow="Our services"
            title="The right solution for every idea."
            description="Explore our services and find the right fit for what you want to make."
          />
          <div className="service-grid">
            {services.map((service, index) => (
              <ServiceCard service={service} index={index} key={service.slug} />
            ))}
          </div>
          <p className="image-disclaimer-copy">Photography is illustrative and does not represent completed HJMH client projects.</p>
        </div>
      </section>

      <section className="section section-goals">
        <div className="container goals-grid">
          <div className="goals-intro">
            <SectionHeading eyebrow="Find the right solution" title="What are you looking to achieve?" />
            <p>Start with your goal. We will help connect you to the right print service.</p>
          </div>
          <div className="goals-list">
            {goals.map((goal, index) => (
              <article className="goal-row" key={goal.title}>
                <span className="goal-number">0{index + 1}</span>
                <h3>{goal.title}</h3>
                <div className="goal-links">
                  {goal.services.map((service) => (
                    <Link href={service.href} key={service.href}>{service.title} <span aria-hidden="true">↗</span></Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-faq">
        <div className="container faq-grid">
          <div>
            <SectionHeading eyebrow="Good to know" title="A few helpful answers." />
            <p className="faq-intro">Still have questions? Get in touch and tell us what you are planning.</p>
            <Link className="button button-primary" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="before-contact">
        <div className="container before-contact-inner">
          <span className="before-contact-icon" aria-hidden="true">i</span>
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Before you get in touch</p>
            <h2>A few details help us understand your project.</h2>
            <p>When contacting us, share the type of product you need, the quantity, preferred size, any available artwork and your preferred completion date.</p>
          </div>
          <Link className="text-link" href="/contact">Let&apos;s talk <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <SiteCTA
        eyebrow="Need a hand choosing?"
        title="Not sure which service you need?"
        description="Tell us about your project and we can discuss suitable options with you."
        buttonLabel="Get in touch"
      />
    </main>
  );
}
