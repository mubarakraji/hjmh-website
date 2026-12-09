import Image from "next/image";
import Link from "next/link";
import { services } from "../lib/services";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="HJMH Innovations home">
            <Image src="/logo.png" alt="HJMH Innovations Limited" width={154} height={101} />
          </Link>
          <p>High-quality printing, production and branding solutions for individuals, businesses and organisations.</p>
          <p className="footer-tagline">From idea to impression.</p>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          <Link href="/">Home</Link>
          <Link href="/about">About us</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact us</Link>
        </div>
        <div className="footer-links footer-services">
          <h2>Our services</h2>
          {services.map((service) => (
            <Link href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>
          ))}
        </div>
        <div className="footer-links footer-location">
          <h2>Find us</h2>
          <p>Suite B1, SHM Complex,<br />Mabushi, Abuja, Nigeria.</p>
          <Link href="/contact" className="text-link">Contact details <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} HJMH Innovations Limited. All rights reserved.</span>
        <span>Printing. Production. Branding.</span>
      </div>
    </footer>
  );
}
