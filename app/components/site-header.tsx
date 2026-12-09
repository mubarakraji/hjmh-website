"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "../lib/services";
import { TemplateButton } from "./site-ui";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const servicesToggleRef = useRef<HTMLButtonElement>(null);
  const navMenuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        servicesDropdownRef.current?.contains(event.target)
      ) {
        return;
      }

      setServicesOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        servicesToggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        (navMenuRef.current?.contains(event.target) ||
          menuButtonRef.current?.contains(event.target))
      ) {
        return;
      }

      setMenuOpen(false);
      setServicesOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  return (
    <div className="master-navigation">
      <header className={`navbar w-nav${menuOpen ? " w--open" : ""}`}>
        <div className="nav-container">
          <Link
            className="brand-nav w-nav-brand"
            href="/"
            aria-label="HJMH Innovations home"
            onClick={closeMenu}
          >
            <Image
              src="/logo.png"
              alt="HJMH Innovations Limited"
              width={148}
              height={96}
              priority
              className="logo-nav"
            />
          </Link>
          <nav
            ref={navMenuRef}
            className={`nav-menu w-nav-menu${menuOpen ? " is-open w--open" : ""}`}
            aria-label="Main navigation"
          >
            <div className="nav-menu-inner">
              <Link className="nav-link w-inline-block" href="/" onClick={closeMenu}>
                Home
              </Link>
              <Link className="nav-link w-inline-block" href="/about" onClick={closeMenu}>
                About Us
              </Link>
              <div
                className={`nav-dropdown w-dropdown${servicesOpen ? " w--open" : ""}`}
                ref={servicesDropdownRef}
              >
                <div className="hjmh-services-nav-control">
                  <Link
                    className="nav-link w-inline-block hjmh-services-nav-link"
                    href="/services"
                    onClick={closeMenu}
                  >
                    Services
                  </Link>
                  <button
                    ref={servicesToggleRef}
                    type="button"
                    className="nav-dropdown-toggle hjmh-services-dropdown-toggle"
                    aria-label={servicesOpen ? "Close services menu" : "Open services menu"}
                    aria-expanded={servicesOpen}
                    aria-controls="hjmh-services-menu"
                    onClick={() => setServicesOpen((isOpen) => !isOpen)}
                  >
                    <span className="icon-dropdown" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none">
                        <path
                          d="m3 4.5 3 3 3-3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
                <div
                  id="hjmh-services-menu"
                  className={`nav-dropdown-list w-dropdown-list${servicesOpen ? " w--open" : ""}`}
                >
                  <div className="nav-inner-dropdown-list">
                    <Link className="nav-dropdown-link" href="/services" onClick={closeMenu}>
                      All Services
                    </Link>
                    {services.map((service) => (
                      <Link
                        className="nav-dropdown-link"
                        href={`/services/${service.slug}`}
                        key={service.slug}
                        onClick={closeMenu}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </nav>
          <div className="nav-right">
            <TemplateButton href="/contact">Contact Us</TemplateButton>
            <button
              ref={menuButtonRef}
              type="button"
              className={`menu-button${menuOpen ? " w--open" : ""}`}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <span className="menu-button-inner open" aria-hidden="true">
                <span className="icon-nav-menu">
                  <svg viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 3h8M2 6h8M2 9h8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
              <span className="menu-button-inner close" aria-hidden="true">
                <span className="icon-nav-menu">
                  <svg viewBox="0 0 12 12" fill="none">
                    <path
                      d="m3 3 6 6M9 3 3 9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
