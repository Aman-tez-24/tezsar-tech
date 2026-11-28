"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import "./Navigation.css";

const serviceLinks = [
  {
    title: "Web Development",
    href: "/services/web-development",
  },
  {
    title: "Software & Product Engineering",
    href: "/services/software-engineering",
  },
  {
    title: "Mobile App Development",
    href: "/services/app-development",
  },
  {
    title: "UI/UX Design",
    href: "/services/ui-ux-design",
  },
  {
    title: "AI & Intelligent Automation",
    href: "/services/ai-automation",
  },
  {
    title: "Cloud & Infrastructure",
    href: "/services/cloud-infrastructure",
  },
];

const aboutLinks = [
  {
    title: "About Us",
    href: "/about",
  },
  {
    title: "Our Process",
    href: "/process",
  },
];

export default function Navigation() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setAboutOpen(false);
  };

  return (
    <header className="tech-navbar">
      <div className="tech-navbar-inner">
        {/* BRAND */}

        <Link
          href="/"
          className="tech-navbar-brand"
          aria-label="TezSar Technology Home"
          onClick={closeMenus}
        >
          <Image
            src="/logo/logo.png"
            alt="TezSar"
            width={150}
            height={55}
            priority
            className="tech-navbar-logo"
          />

          <span className="tech-navbar-brand-divider" />

          <span className="tech-navbar-brand-label">TECHNOLOGY</span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav className="tech-navbar-desktop" aria-label="Main navigation">
          <Link
            href="/"
            className={`tech-navbar-link ${isActive("/") ? "active" : ""}`}
          >
            Home
          </Link>

          {/* SERVICES DROPDOWN */}

          <div className="tech-navbar-dropdown">
            <button
              type="button"
              className={`tech-navbar-link tech-navbar-dropdown-trigger ${
                isActive("/services") ? "active" : ""
              }`}
              aria-expanded={servicesOpen}
              onClick={() => {
                setServicesOpen(!servicesOpen);
                setAboutOpen(false);
              }}
            >
              Services
              <ChevronDown
                size={14}
                className={servicesOpen ? "rotated" : ""}
              />
            </button>

            {servicesOpen && (
              <div className="tech-navbar-dropdown-menu">
                <div className="tech-navbar-dropdown-heading">
                  <span>OUR CAPABILITIES</span>
                  <p>Technology built around your ambitions.</p>
                </div>

                {serviceLinks.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="tech-navbar-dropdown-link"
                    onClick={closeMenus}
                  >
                    {service.title}
                    <ArrowUpRight size={15} />
                  </Link>
                ))}

                <Link
                  href="/services"
                  className="tech-navbar-dropdown-all"
                  onClick={closeMenus}
                >
                  Explore all services
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/solutions"
            className={`tech-navbar-link ${
              isActive("/solutions") ? "active" : ""
            }`}
          >
            Solutions
          </Link>

          <Link
            href="/work"
            className={`tech-navbar-link ${isActive("/work") ? "active" : ""}`}
          >
            Work
          </Link>

          {/* ABOUT DROPDOWN */}

          <div className="tech-navbar-dropdown">
            <button
              type="button"
              className={`tech-navbar-link tech-navbar-dropdown-trigger ${
                isActive("/about") || isActive("/process") ? "active" : ""
              }`}
              aria-expanded={aboutOpen}
              onClick={() => {
                setAboutOpen(!aboutOpen);
                setServicesOpen(false);
              }}
            >
              About
              <ChevronDown size={14} className={aboutOpen ? "rotated" : ""} />
            </button>

            {aboutOpen && (
              <div className="tech-navbar-dropdown-menu tech-navbar-about-menu">
                {aboutLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="tech-navbar-dropdown-link"
                    onClick={closeMenus}
                  >
                    {item.title}
                    <ArrowUpRight size={15} />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={`tech-navbar-link ${
              isActive("/contact") ? "active" : ""
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* DESKTOP CTA */}

        <Link href="/get-started" className="tech-navbar-cta">
          <span>Start a Project</span>
          <ArrowUpRight size={16} />
        </Link>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="tech-navbar-mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}

      <div className={`tech-navbar-mobile ${mobileOpen ? "open" : ""}`}>
        <nav aria-label="Mobile navigation">
          <Link href="/" onClick={closeMenus}>
            Home
          </Link>

          <div className="tech-navbar-mobile-group">
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown
                size={17}
                className={servicesOpen ? "rotated" : ""}
              />
            </button>

            {servicesOpen && (
              <div className="tech-navbar-mobile-submenu">
                <Link href="/services" onClick={closeMenus}>
                  All Services
                </Link>

                {serviceLinks.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={closeMenus}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/solutions" onClick={closeMenus}>
            Solutions
          </Link>

          <Link href="/work" onClick={closeMenus}>
            Work
          </Link>

          <div className="tech-navbar-mobile-group">
            <button
              type="button"
              onClick={() => setAboutOpen(!aboutOpen)}
              aria-expanded={aboutOpen}
            >
              About
              <ChevronDown size={17} className={aboutOpen ? "rotated" : ""} />
            </button>

            {aboutOpen && (
              <div className="tech-navbar-mobile-submenu">
                {aboutLinks.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeMenus}>
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/contact" onClick={closeMenus}>
            Contact
          </Link>

          <Link
            href="/get-started"
            className="tech-navbar-mobile-cta"
            onClick={closeMenus}
          >
            Start a Project
            <ArrowUpRight size={18} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
