import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/shared/Container";
import Image from "next/image";
const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our services", href: "/services" },
      { label: "Solutions", href: "/solutions" },
      { label: "Our work", href: "/work" },
      { label: "Our process", href: "/process" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web development", href: "/services/web-development" },
      { label: "App development", href: "/services/app-development" },
      { label: "UI/UX design", href: "/services/ui-ux-design" },
      { label: "AI & automation", href: "/services/ai-automation" },
      { label: "Cloud solutions", href: "/services/cloud-infrastructure" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Start a project", href: "/get-started" },
      { label: "Careers", href: "mailto:careers@tezsar.in" },
      { label: "TezSar", href: "https://tezsar.in" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="tech-footer">
      <Container>
        <div className="tech-footer__top">
          <div className="tech-footer__brand">
            <Link href="/" className="tech-footer__wordmark">
              <Image
                src="/logo/logo.png"
                alt="TezSar"
                width={150}
                height={55}
                priority
                className="tech-footer__logo"
              />
            </Link>

            <span className="tech-footer__division">TECHNOLOGY</span>

            <p>
              Thoughtful technology. Meaningful experiences. Digital solutions
              built to move businesses forward.
            </p>

            <Link href="/get-started" className="tech-footer__project-link">
              Have a project in mind?
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {footerGroups.map((group) => (
            <div className="tech-footer__group" key={group.title}>
              <h3>{group.title}</h3>

              {group.links.map((link) => (
                <Link href={link.href} key={link.label}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="tech-footer__bottom">
          <p>
            © {new Date().getFullYear()} TezSar Technology. All rights reserved.
          </p>

          <div className="tech-footer__legal">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>

          <div className="tech-footer__socials">
            <a
              href="https://www.linkedin.com/company/tezsar-in/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <span>in</span>
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <span>IG</span>
            </a>
            <a
              href="https://github.com/Aman-tez-24"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <span>GH</span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
