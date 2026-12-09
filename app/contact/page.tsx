import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Visit HJMH Innovations in Mabushi, Abuja, to discuss printing, production and branding requirements.",
};

const projectDetails = [
  "The product or service you need",
  "Quantity, size and specifications",
  "Artwork or brand assets, if available",
  "Your preferred completion date",
];

export default function ContactPage() {
  return (
    <main>
      <section className="hjmh-contact-hero" aria-labelledby="contact-hero-title">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="hjmh-contact-hero-inner">
            <div className="hjmh-contact-hero-copy template-reveal">
              <p className="hjmh-contact-eyebrow">Contact HJMH Innovations</p>
              <h1 id="contact-hero-title">Let&apos;s talk about your next project.</h1>
              <p className="hjmh-contact-hero-description">
                Have a question or need to discuss printing, production or branding? Visit us in
                Mabushi, Abuja.
              </p>
              <Link href="/services" className="hjmh-contact-services-link">
                Explore Our Services <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <aside className="hjmh-contact-location-card template-reveal">
              <p className="hjmh-contact-card-label">Visit Us</p>
              <h2>Mabushi, Abuja</h2>
              <address>
                Suite B1, SHM Complex,
                <br />
                Mabushi, Abuja,
                <br />
                Nigeria.
              </address>
              <p className="hjmh-contact-location-note">HJMH Innovations Limited</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section hjmh-contact-project-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="hjmh-contact-project-grid">
            <div className="hjmh-contact-project-copy template-reveal">
              <p className="hjmh-contact-section-label">Planning a print project?</p>
              <h2>A few details help us guide you.</h2>
              <p>
                When you are ready to get in touch, having these details to hand can help us
                understand what you need.
              </p>
              <Link
                href="/services"
                className="hjmh-contact-services-link hjmh-contact-services-link-dark"
              >
                Browse our services <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <ol className="hjmh-contact-project-list">
              {projectDetails.map((detail, index) => (
                <li key={detail}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
