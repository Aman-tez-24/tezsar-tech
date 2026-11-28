"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Layers3,
  Palette,
  Smartphone,
  Cloud,
  Workflow,
} from "lucide-react";
import type { Service } from "@/lib/data/services";
import "./ServiceDetailPage.css";

interface ServiceDetailPageProps {
  service: Service;
}

const serviceIcons: Record<string, React.ElementType> = {
  "web-development": Code2,
  "software-engineering": Layers3,
  "app-development": Smartphone,
  "ui-ux-design": Palette,
  "ai-automation": Cpu,
  "cloud-infrastructure": Cloud,
};

const serviceHighlights: Record<string, string[]> = {
  "web-development": [
    "Responsive and accessible interfaces",
    "Performance-focused development",
    "Scalable frontend architecture",
  ],
  "software-engineering": [
    "Structured application architecture",
    "Reliable backend integration",
    "Maintainable software systems",
  ],
  "app-development": [
    "Intuitive mobile experiences",
    "Connected application services",
    "Consistent cross-device interfaces",
  ],
  "ui-ux-design": [
    "User-centered design decisions",
    "Consistent visual systems",
    "Clear and intuitive interactions",
  ],
  "ai-automation": [
    "Practical AI integration",
    "Workflow-focused automation",
    "Responsible implementation",
  ],
  "cloud-infrastructure": [
    "Reliable deployment foundations",
    "Connected backend services",
    "Maintainable infrastructure",
  ],
};

export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const Icon = serviceIcons[service.slug] || Workflow;
  const highlights = serviceHighlights[service.slug] || [];

  return (
    <main className="tech-service-detail">
      {/* HERO */}
      <section className="tech-service-detail-hero">
        <div className="tech-service-detail-glow" />

        <div className="tech-service-detail-container tech-service-detail-hero-inner">
          <motion.div
            className="tech-service-detail-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link href="/services" className="tech-service-detail-back">
              <ArrowLeft size={15} />
              All services
            </Link>

            <div className="tech-service-detail-eyebrow">
              <span />
              {service.category}
            </div>

            <h1>
              {service.title.split(" ").slice(0, -1).join(" ")}{" "}
              <span>{service.title.split(" ").slice(-1)}</span>
            </h1>

            <p>{service.description}</p>

            <div className="tech-service-detail-actions">
              <Link href="/get-started" className="tech-service-detail-primary">
                Start a project
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="#tech-service-overview"
                className="tech-service-detail-secondary"
              >
                Explore capabilities
                <ArrowDown size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="tech-service-detail-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <div className="tech-service-detail-ring tech-service-ring-outer" />
            <div className="tech-service-detail-ring tech-service-ring-middle" />
            <div className="tech-service-detail-ring tech-service-ring-inner" />

            <div className="tech-service-detail-icon">
              <Icon size={57} strokeWidth={1.2} />
            </div>

            <span className="tech-service-detail-orbit-dot" />
            <span className="tech-service-detail-orbit-dot tech-service-dot-two" />
          </motion.div>
        </div>

        <div className="tech-service-detail-hero-bottom">
          <span>TEZSAR TECHNOLOGY</span>
          <span>DESIGN. ENGINEER. DELIVER.</span>
        </div>
      </section>

      {/* OVERVIEW */}
      <section
        className="tech-service-detail-overview"
        id="tech-service-overview"
      >
        <div className="tech-service-detail-container">
          <div className="tech-service-detail-section-top">
            <div className="tech-service-detail-eyebrow tech-service-eyebrow-dark">
              <span />
              SERVICE OVERVIEW
            </div>

            <span>01 / 04</span>
          </div>

          <div className="tech-service-detail-overview-grid">
            <h2>
              Turning complex
              <br />
              challenges into
              <br />
              <span>clear solutions.</span>
            </h2>

            <div className="tech-service-detail-overview-copy">
              <p>{service.overview}</p>

              <p>
                We focus on understanding your requirements, selecting
                appropriate technologies and delivering solutions that are
                practical, dependable and built with room to grow.
              </p>

              <div className="tech-service-detail-highlights">
                {highlights.map((highlight) => (
                  <div key={highlight}>
                    <Check size={17} />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="tech-service-detail-capabilities">
        <div className="tech-service-detail-container">
          <div className="tech-service-detail-capabilities-heading">
            <div>
              <div className="tech-service-detail-eyebrow">
                <span />
                WHAT WE DO
              </div>

              <h2>
                Capabilities built
                <br />
                <span>around your needs.</span>
              </h2>
            </div>

            <p>
              A focused set of capabilities that can be combined to address your
              specific requirements.
            </p>
          </div>

          <div className="tech-service-detail-capabilities-grid">
            {service.capabilities.map((capability, index) => (
              <motion.div
                className="tech-service-detail-capability"
                key={capability}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>

                <h3>{capability}</h3>

                <ArrowUpRight size={18} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="tech-service-detail-technologies">
        <div className="tech-service-detail-container tech-service-detail-tech-grid">
          <div className="tech-service-detail-tech-content">
            <div className="tech-service-detail-eyebrow tech-service-eyebrow-dark">
              <span />
              OUR TECHNOLOGY
            </div>

            <h2>
              The right tools.
              <br />
              <span>Thoughtfully applied.</span>
            </h2>

            <p>
              We select technologies based on project requirements,
              maintainability and long-term value rather than following trends
              without purpose.
            </p>
          </div>

          <div className="tech-service-detail-tech-list">
            {service.technologies.map((technology, index) => (
              <motion.div
                className="tech-service-detail-tech-item"
                key={technology}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>

                <p>{technology}</p>

                <ArrowUpRight size={16} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="tech-service-detail-outcomes">
        <div className="tech-service-detail-container">
          <div className="tech-service-detail-outcomes-heading">
            <div className="tech-service-detail-eyebrow">
              <span />
              THE VALUE WE CREATE
            </div>

            <h2>
              Built to make
              <br />
              <span>a meaningful difference.</span>
            </h2>
          </div>

          <div className="tech-service-detail-outcomes-grid">
            {service.outcomes.map((outcome, index) => (
              <div className="tech-service-detail-outcome" key={outcome}>
                <span>0{index + 1}</span>
                <Check size={19} />
                <h3>{outcome}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tech-service-detail-cta">
        <div className="tech-service-detail-container">
          <div className="tech-service-detail-eyebrow tech-service-eyebrow-dark">
            <span />
            LET'S TALK ABOUT YOUR PROJECT
          </div>

          <h2>
            Have something
            <br />
            <span>in mind?</span>
          </h2>

          <p>
            Let's discuss your requirements and explore how this service can
            help move your business forward.
          </p>

          <Link href="/get-started" className="tech-service-detail-cta-button">
            Tell us about your project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
