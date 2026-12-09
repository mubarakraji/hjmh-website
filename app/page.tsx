import Image from "next/image";
import Link from "next/link";
import { ArrowLink, SectionHeading, ServiceCard, SiteCTA } from "./components/site-ui";
import { services } from "./lib/services";

const facts = [
  { figure: "6", label: "Core services", detail: "Printing and branding for a range of needs." },
  { figure: "5", label: "Customer segments", detail: "From individuals to large organisations." },
  { figure: "3", label: "Core capabilities", detail: "Printing, production and branding." },
  { figure: "1 to bulk", label: "Print quantities", detail: "Digital printing for single copies and bulk runs." },
];

const audiences = [
  {
    number: "01",
    title: "Individuals",
    description: "Personal printing, gifts and materials for special occasions.",
  },
  {
    number: "02",
    title: "Small and medium-sized businesses",
    description: "Professional stationery, promotional materials and branding to support business growth.",
  },
  {
    number: "03",
    title: "Corporate organisations",
    description: "Consistent branded materials for communications, events and everyday operations.",
  },
  {
    number: "04",
    title: "Government agencies",
    description: "Printing and promotional materials for institutional communications and public programmes.",
  },
  {
    number: "05",
    title: "Large-scale clients",
    description: "Printing and branding solutions for bulk orders and extensive projects.",
  },
];

const occasions = [
  {
    title: "Business essentials",
    description: "Give your business a consistent look with cards, letterheads and folders.",
    image: "/images/stationery.jpg",
    alt: "A collection of printed business cards",
    href: "/services/corporate-stationery",
    service: "Corporate stationery",
  },
  {
    title: "Events and exhibitions",
    description: "Bring your event to life with banners, displays and branded items.",
    image: "/images/large-format.jpg",
    alt: "Large-format printing equipment producing a display",
    href: "/services/large-format-printing",
    service: "Large-format printing",
  },
  {
    title: "Marketing campaigns",
    description: "Reach your audience with flyers, posters and promotional materials.",
    image: "/images/promotional-print.jpg",
    alt: "Printed promotional materials",
    href: "/services/promotional-materials",
    service: "Promotional materials",
  },
  {
    title: "Corporate gifts",
    description: "Make your brand part of everyday life with personalised merchandise.",
    image: "/images/merchandise.jpg",
    alt: "Printed branded merchandise",
    href: "/services/branded-merchandise",
    service: "Branded merchandise",
  },
];

export const metadata = {
  title: "HJMH Innovations | Printing & Branding in Abuja",
  description:
    "Discover professional printing, production and branding solutions for individuals, businesses and organisations in Abuja.",
};

export default function HomePage() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> Printing. Production. Branding.</p>
              <h1>From idea to <span>impression.</span></h1>
              <p className="hero-description">
                Bring your ideas to life with high-quality printing, professional branding and
                innovative production solutions. From individual orders to large-scale projects,
                HJMH Innovations helps you make the right impression.
              </p>
              <div className="button-row">
                <Link className="button button-primary" href="/contact">Contact us <span aria-hidden="true">↗</span></Link>
                <Link className="button button-secondary" href="/services">Explore our services <span aria-hidden="true">→</span></Link>
              </div>
              <p className="hero-location"><span aria-hidden="true">●</span> Proudly based in Mabushi, Abuja</p>
            </div>
            <div className="hero-visual" aria-label="Illustrative print-industry photography">
              <div className="hero-photo hero-photo-main">
                <Image
                  src="/images/printing-press.jpg"
                  alt="A print studio with production equipment and finished materials"
                  fill
                  priority
                  sizes="(max-width: 800px) 90vw, 48vw"
                />
              </div>
              <div className="hero-photo hero-photo-small">
                <Image
                  src="/images/stationery.jpg"
                  alt="Printed business stationery"
                  fill
                  sizes="220px"
                />
              </div>
              <div className="hero-stamp"><span>Ideas</span><strong>made<br />visible</strong><span>Since day one</span></div>
              <div className="hero-caption"><span className="caption-dot" /> Quality in every detail</div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>Quality print, made for your next big idea.</span>
            <span className="hero-bottom-mark">HJMH <span>INNOVATIONS</span></span>
          </div>
        </section>

        <section className="facts-strip" aria-label="HJMH at a glance">
          <div className="container facts-grid">
            {facts.map((fact) => (
              <article className="fact-card" key={fact.label}>
                <p className="fact-figure">{fact.figure}</p>
                <div>
                  <h2>{fact.label}</h2>
                  <p>{fact.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-intro">
          <div className="container intro-grid">
            <div className="intro-visual">
              <div className="intro-image">
                <Image
                  src="/images/brand-identity.jpg"
                  alt="Creative brand identity materials arranged in a studio"
                  fill
                  sizes="(max-width: 800px) 90vw, 42vw"
                />
              </div>
              <div className="intro-note"><strong>Thoughtful</strong><span>from first idea<br />to final print.</span></div>
            </div>
            <div className="intro-copy">
              <SectionHeading eyebrow="Who we are" title="Bringing your ideas to life through print." />
              <p>
                HJMH Innovations Limited is an Abuja-based printing, production and branding
                company providing reliable print solutions for individuals, businesses and
                organisations. We combine quality, attention to detail and innovation to produce
                materials that communicate your message and strengthen your brand identity.
              </p>
              <ArrowLink href="/about">More about us</ArrowLink>
            </div>
          </div>
        </section>

        <section className="section section-services">
          <div className="container">
            <SectionHeading
              eyebrow="What we do"
              title="Everything your brand needs in print."
              description="Discover printing and branding solutions tailored to your everyday needs, business requirements and large-scale projects."
            />
            <div className="service-grid">
              {services.map((service, index) => (
                <ServiceCard service={service} index={index} key={service.slug} />
              ))}
            </div>
            <div className="section-action">
              <ArrowLink href="/services">View all services</ArrowLink>
            </div>
          </div>
        </section>

        <section className="section section-difference">
          <div className="container difference-layout">
            <div className="difference-intro">
              <SectionHeading eyebrow="The HJMH difference" title="More than print. A lasting impression." />
              <p>Every detail matters. We bring care, consistency and fresh thinking to the work we do.</p>
            </div>
            <div className="difference-list">
              <article className="difference-item">
                <span className="difference-number">01</span>
                <div><h3>Quality you can see</h3><p>We focus on producing materials to a high standard, with attention to the details that make your brand stand out.</p></div>
              </article>
              <article className="difference-item">
                <span className="difference-number">02</span>
                <div><h3>Reliability you can trust</h3><p>From small orders to large-scale projects, we are committed to consistent results and dependable delivery.</p></div>
              </article>
              <article className="difference-item">
                <span className="difference-number">03</span>
                <div><h3>Innovative solutions</h3><p>We approach every requirement with a focus on practical solutions, visibility and growth.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-audiences">
          <div className="container">
            <SectionHeading
              eyebrow="Who we serve"
              title="Print solutions for every scale."
              description="We help people and organisations make their message matter, whatever the size of the job."
            />
            <div className="audience-grid">
              {audiences.map((audience) => (
                <article className="audience-card" key={audience.number}>
                  <span>{audience.number}</span>
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-occasions">
          <div className="container">
            <SectionHeading
              eyebrow="Made for your needs"
              title="Whatever you have in mind, make it visible."
              description="From the everyday essentials to the big moments, find a print solution for what you want to achieve."
            />
            <div className="occasion-grid">
              {occasions.map((occasion, index) => (
                <Link href={occasion.href} className="occasion-card" key={occasion.title}>
                  <div className="occasion-image">
                    <Image src={occasion.image} alt={occasion.alt} fill sizes="(max-width: 700px) 90vw, 25vw" />
                    <span className="occasion-index">0{index + 1}</span>
                  </div>
                  <div className="occasion-copy">
                    <p className="card-kicker">{occasion.service}</p>
                    <h3>{occasion.title}</h3>
                    <p>{occasion.description}</p>
                    <span className="text-link">Explore service <span aria-hidden="true">↗</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="image-disclaimer">
          <div className="container"><p>Photography is illustrative; project imagery will be added when genuine HJMH work is available.</p></div>
        </section>

        <SiteCTA
          eyebrow="Have a project in mind?"
          title="From ideas to reality, we print excellence."
          description="Tell us what you need and let us help you find the right printing or branding solution."
          buttonLabel="Contact us"
        />
      </main>
    </>
  );
}
