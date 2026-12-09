import Image from "next/image";
import Link from "next/link";
import { services } from "../lib/services";

export function SiteFooter() {
  return (
    <footer className="footer hjmh-footer">
      <div className="master-footer">
        <div className="footer-top-tile">
          <div className="footer-brand-wrap">
            <Link href="/" aria-label="HJMH Innovations home">
              <Image
                src="/logo.png"
                alt="HJMH Innovations Limited"
                width={180}
                height={117}
                className="hjmh-footer-logo"
              />
            </Link>
            <p className="limit-500">
              High-quality printing, production and branding solutions for individuals,
              businesses and organisations.
            </p>
            <div className="label-small">From idea to impression.</div>
          </div>
        </div>
        <div className="footer-columns">
          <div className="footer-column">
            <div className="label-small tone-medium">Explore</div>
            <div className="footer-links-column">
              <Link className="footer-link" href="/">Home</Link>
              <Link className="footer-link" href="/about">About Us</Link>
              <Link className="footer-link" href="/services">Services</Link>
              <Link className="footer-link" href="/contact">Contact Us</Link>
            </div>
          </div>
          <div className="footer-column">
            <div className="label-small tone-medium">Our Services</div>
            <div className="footer-links-column">
              {services.map((service) => (
                <Link
                  className="footer-link"
                  href={`/services/${service.slug}`}
                  key={service.slug}
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="footer-column hjmh-footer-address">
            <div className="label-small tone-medium">Visit Us</div>
            <address className="not-italic">
              Suite B1, SHM Complex,
              <br />
              Mabushi, Abuja, Nigeria.
            </address>
            <Link className="footer-legal-link" href="/contact">
              Get in touch <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="footer-bottom-right">
          <div className="footer-legal-column">
            <span className="footer-legal-link">
              © {new Date().getFullYear()} HJMH Innovations Limited. All rights reserved.
            </span>
          </div>
          <div className="label-small">Printing · Production · Branding</div>
        </div>
      </div>
    </footer>
  );
}
