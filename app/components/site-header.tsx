import Image from "next/image";
import Link from "next/link";
import { services } from "../lib/services";

export function SiteHeader() {
  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span>Printing. Production. Branding.</span>
          <span>Suite B1, SHM Complex, Mabushi, Abuja</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="HJMH Innovations home">
            <Image src="/logo.png" alt="HJMH Innovations Limited" width={142} height={93} />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <details className="nav-dropdown">
              <summary>Services <span aria-hidden="true">⌄</span></summary>
              <div className="dropdown-panel">
                <Link href="/services" className="dropdown-overview">All services <span aria-hidden="true">↗</span></Link>
                {services.map((service) => (
                  <Link href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>
                ))}
              </div>
            </details>
            <Link href="/contact">Contact us</Link>
          </nav>
          <Link className="button button-primary header-cta" href="/contact">Let&apos;s talk <span aria-hidden="true">↗</span></Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu"><span /><span /></summary>
            <nav aria-label="Mobile navigation">
              <Link href="/">Home</Link>
              <Link href="/about">About us</Link>
              <Link href="/services">Services overview</Link>
              {services.map((service) => (
                <Link className="mobile-sub-link" href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>
              ))}
              <Link href="/contact">Contact us</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
