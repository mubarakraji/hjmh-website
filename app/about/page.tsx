import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading, SiteCTA } from "../components/site-ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HJMH Innovations, our mission, vision and commitment to quality, reliability and innovation.",
};

const values = [
  {
    number: "01",
    title: "Quality",
    description: "A commitment to high standards in every print and production job.",
  },
  {
    number: "02",
    title: "Reliability",
    description: "Consistent results and dependable service, regardless of order size.",
  },
  {
    number: "03",
    title: "Innovation",
    description: "A forward-looking approach to printing technology and branding solutions.",
  },
  {
    number: "04",
    title: "Customer focus",
    description: "Understanding customer requirements and working towards the results they expect.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> About HJMH Innovations</p>
            <h1>Built around quality. <span>Driven by innovation.</span></h1>
            <p>We help individuals, businesses and organisations turn ideas into professionally printed and branded materials.</p>
            <Link className="button button-primary" href="/services">Discover what we do <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="about-photo-stack">
            <div className="about-photo-large">
              <Image src="/images/printing-press.jpg" alt="Printing equipment in a creative production studio" fill priority sizes="(max-width: 800px) 90vw, 45vw" />
            </div>
            <div className="about-photo-small">
              <Image src="/images/stationery.jpg" alt="Printed business stationery" fill sizes="220px" />
            </div>
            <span className="photo-stamp">Print<br />with purpose</span>
          </div>
        </div>
        <div className="container">
          <p className="image-disclaimer-copy">Photography is illustrative and does not represent completed HJMH client projects.</p>
        </div>
      </section>

      <section className="section">
        <div className="container company-grid">
          <div className="company-aside">
            <p className="eyebrow"><span className="eyebrow-line" /> Our company</p>
            <p className="company-aside-note">Your partner in printing, production and branding.</p>
            <span className="company-aside-mark">HJMH <small>INNOVATIONS</small></span>
          </div>
          <div className="company-copy">
            <h2>Ideas deserve to be seen, felt and remembered.</h2>
            <p>
              HJMH Innovations Limited provides high-quality, reliable and innovative print
              solutions for individuals, small and medium-sized enterprises, corporate
              organisations, government agencies and large-scale clients.
            </p>
            <p>
              Based in Mabushi, Abuja, our services cover digital printing, large-format printing,
              corporate stationery, signage, branded merchandise and promotional materials.
              Whether you need a single print or materials for a larger project, our focus is on
              delivering solutions that reflect your needs and represent your brand professionally.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container mission-grid">
          <article className="mission-card mission-card-dark">
            <span className="mission-icon" aria-hidden="true">↗</span>
            <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" /> Our mission</p>
            <h2>Print that moves your business forward.</h2>
            <p>To support businesses of every scale in meeting their printing demands with services that consistently exceed expectations.</p>
          </article>
          <article className="mission-card mission-card-gold">
            <span className="mission-icon" aria-hidden="true">✳</span>
            <p className="eyebrow"><span className="eyebrow-line" /> Our vision</p>
            <h2>Built for the future of print.</h2>
            <p>To become a leading printing conglomerate comprising specialised departments, adopting the latest global printing technologies and standards, and serving clients across Nigeria and beyond.</p>
          </article>
        </div>
      </section>

      <section className="section section-values">
        <div className="container">
          <SectionHeading
            eyebrow="What drives us"
            title="Good work starts with good principles."
            description="The standards behind every decision, every detail and every finished piece."
          />
          <div className="value-grid">
            {values.map((value) => (
              <article className="value-card" key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-approach">
        <div className="container approach-grid">
          <div className="approach-image">
            <Image src="/images/screen-printing.jpg" alt="Screen-printing production in progress" fill sizes="(max-width: 800px) 90vw, 46vw" />
            <span className="approach-image-label">The craft behind every impression</span>
          </div>
          <div className="approach-copy">
            <SectionHeading eyebrow="Our approach" title="Good print starts with understanding your needs." />
            <p>
              Every project has a purpose. Whether it is a business card, a promotional campaign
              or a large display, the right materials and presentation can make a difference.
              Our focus is on understanding what you want to achieve and helping you bring that
              idea to life through print.
            </p>
            <Link className="button button-secondary" href="/contact">Talk about your project <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <SiteCTA
        eyebrow="Let's create something"
        title="Let's create something that makes an impression."
        description="Discover how our printing and branding services can support your next project."
        buttonLabel="Explore our services"
        buttonHref="/services"
        secondaryLabel="Contact us"
      />
    </main>
  );
}
