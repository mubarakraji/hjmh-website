import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading } from "../components/site-ui";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact HJMH Innovations in Mabushi, Abuja, to discuss your printing and branding requirements.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact HJMH Innovations"
        title="Let's talk about your next project."
        description="Have a question, need more information or want to discuss your printing and branding requirements? We are here to help."
        image="/images/stationery.jpg"
        imageAlt="Printed stationery ready for a business meeting"
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-intro">
            <SectionHeading eyebrow="Get in touch" title="A good conversation is a great place to start." />
            <p>Tell us what you are looking to print, how many you need, and when you need them. We can help you explore suitable options.</p>
            <Link className="text-link" href="/services">Explore our services <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="contact-cards">
            <article className="contact-card contact-card-address">
              <span className="contact-card-index">01 / VISIT US</span>
              <h2>Find us in Mabushi.</h2>
              <address>Suite B1, SHM Complex,<br />Mabushi, Abuja,<br />Nigeria.</address>
              <span className="contact-pin" aria-hidden="true">+</span>
            </article>
            <article className="contact-card contact-card-note">
              <span className="contact-card-index">02 / YOUR PROJECT</span>
              <h2>What can we help you print?</h2>
              <p>When you get in touch, it helps to share the product, quantity, size, any available artwork and your preferred completion date.</p>
              <span className="contact-card-arrow" aria-hidden="true">↗</span>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-details-note">
        <div className="container contact-details-inner">
          <span className="contact-details-mark" aria-hidden="true">HJ</span>
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Direct contact</p>
            <h2>We are preparing our contact details.</h2>
            <p>Our phone, WhatsApp and email details will be added once confirmed. In the meantime, our office is at Suite B1, SHM Complex, Mabushi, Abuja.</p>
          </div>
        </div>
      </section>

      <section className="section contact-services">
        <div className="container contact-services-inner">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Start exploring</p>
            <h2>Not sure where to begin?</h2>
            <p>Browse our services to find a solution for your next print or branding project.</p>
          </div>
          <Link className="button button-primary" href="/services">View our services <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
