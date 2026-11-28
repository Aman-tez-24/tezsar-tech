"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Smartphone,
  Palette,
  Cloud,
  Workflow,
} from "lucide-react";
import "./ServicesPreview.css";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "High-performance websites and digital platforms built to strengthen your online presence and support business growth.",
    icon: Code2,
    href: "/services/web-development",
    category: "DIGITAL EXPERIENCES",
  },
  {
    number: "02",
    title: "Software & Product Engineering",
    description:
      "Scalable software systems and tailored digital products designed around your business needs.",
    icon: Cpu,
    href: "/services/software-engineering",
    category: "CUSTOM SOFTWARE",
  },
  {
    number: "03",
    title: "Mobile App Development",
    description:
      "Intuitive mobile applications that connect your services with customers wherever they are.",
    icon: Smartphone,
    href: "/services/app-development",
    category: "MOBILE SOLUTIONS",
  },
  {
    number: "04",
    title: "UI/UX Design",
    description:
      "Thoughtful interfaces and user experiences that make complex interactions feel effortless.",
    icon: Palette,
    href: "/services/ui-ux-design",
    category: "DESIGN & EXPERIENCE",
  },
  {
    number: "05",
    title: "AI & Intelligent Automation",
    description:
      "Practical intelligent systems and automation that help streamline workflows and improve efficiency.",
    icon: Workflow,
    href: "/services/ai-automation",
    category: "INTELLIGENT SYSTEMS",
  },
  {
    number: "06",
    title: "Cloud & Infrastructure",
    description:
      "Reliable cloud foundations and infrastructure solutions built for performance, security, and scale.",
    icon: Cloud,
    href: "/services/cloud-infrastructure",
    category: "CLOUD TECHNOLOGY",
  },
];

export default function ServicesPreview() {
  return (
    <section className="tech-services-preview">
      <div className="tech-services-inner">
        <motion.div
          className="tech-services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="tech-services-heading-group">
            <div className="tech-services-eyebrow">
              <span className="tech-services-eyebrow-line" />
              <span>WHAT WE DO</span>
            </div>

            <h2 className="tech-services-heading">
              Technology built
              <br />
              around <span>your ambition.</span>
            </h2>
          </div>

          <div className="tech-services-header-side">
            <p className="tech-services-intro">
              From the first idea to the final product, we bring the right
              expertise together to create technology that makes a difference.
            </p>

            <Link href="/services" className="tech-services-all-link">
              Explore all services
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </Link>
          </div>
        </motion.div>

        <div className="tech-services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                className="tech-service-card"
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.1,
                }}
              >
                <Link
                  href={service.href}
                  className="tech-service-card-link"
                  aria-label={`Explore ${service.title}`}
                >
                  <div className="tech-service-card-top">
                    <span className="tech-service-number">
                      {service.number}
                    </span>

                    <span className="tech-service-icon">
                      <Icon size={23} strokeWidth={1.5} />
                    </span>
                  </div>

                  <span className="tech-service-category">
                    {service.category}
                  </span>

                  <h3 className="tech-service-title">{service.title}</h3>

                  <p className="tech-service-description">
                    {service.description}
                  </p>

                  <div className="tech-service-card-bottom">
                    <span>DISCOVER SERVICE</span>
                    <span className="tech-service-arrow">
                      <ArrowUpRight size={17} strokeWidth={1.8} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="tech-services-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>
            Have a requirement that goes beyond these services?
            <span> Let's explore what we can build together.</span>
          </p>

          <Link href="/contact" className="tech-services-contact-link">
            Talk to our team
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
