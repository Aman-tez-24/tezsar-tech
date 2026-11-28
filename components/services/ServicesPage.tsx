"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  Smartphone,
  Palette,
  Cloud,
  Workflow,
  Layers3,
  Check,
} from "lucide-react";
import { services } from "@/lib/data/services";
import "./ServicesPage.css";

const serviceIcons = [Code2, Layers3, Smartphone, Palette, Cpu, Cloud];

const benefits = [
  "Solutions aligned with business objectives",
  "Design and engineering under one roof",
  "Scalable and maintainable technology",
  "Clear communication throughout delivery",
];

export default function ServicesPage() {
  return (
    <main className="tech-services-page">
      {/* HERO */}
      <section className="tech-services-hero">
        <div className="tech-services-hero-glow" />

        <div className="tech-services-container tech-services-hero-inner">
          <motion.div
            className="tech-services-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="tech-services-eyebrow">
              <span />
              WHAT WE DO
            </div>

            <h1>
              Technology
              <br />
              <span>with purpose.</span>
              <br />
              Solutions with impact.
            </h1>

            <p>
              From the first idea to the final product, we bring together
              strategy, design and engineering to build digital solutions that
              move businesses forward.
            </p>

            <div className="tech-services-hero-actions">
              <Link
                href="#tech-services-list"
                className="tech-services-primary-button"
              >
                Explore our services
                <ArrowDown size={17} />
              </Link>

              <Link href="/get-started" className="tech-services-text-button">
                Discuss a project
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="tech-services-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <div className="tech-services-orbit tech-services-orbit-one" />
            <div className="tech-services-orbit tech-services-orbit-two" />
            <div className="tech-services-orbit tech-services-orbit-three" />

            <div className="tech-services-orbit-center">
              <span>T.</span>
              <small>TECHNOLOGY</small>
            </div>

            <div className="tech-services-orbit-item tech-services-orbit-item-one">
              <Code2 size={21} />
            </div>

            <div className="tech-services-orbit-item tech-services-orbit-item-two">
              <Cpu size={21} />
            </div>

            <div className="tech-services-orbit-item tech-services-orbit-item-three">
              <Palette size={21} />
            </div>

            <div className="tech-services-orbit-item tech-services-orbit-item-four">
              <Cloud size={21} />
            </div>
          </motion.div>
        </div>

        <div className="tech-services-hero-bottom">
          <span>01 — OUR CAPABILITIES</span>
          <span>DESIGN. ENGINEER. DELIVER.</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="tech-services-intro">
        <div className="tech-services-container tech-services-intro-inner">
          <div className="tech-services-eyebrow tech-services-eyebrow-dark">
            <span />
            OUR APPROACH
          </div>

          <div className="tech-services-intro-grid">
            <h2>
              The right expertise.
              <br />
              <span>For the right challenge.</span>
            </h2>

            <div className="tech-services-intro-copy">
              <p>
                Every business has different goals, challenges and
                opportunities. That's why we don't believe in one-size-fits-all
                technology.
              </p>

              <p>
                Our services cover the key areas of digital development,
                allowing us to approach each project with the right combination
                of expertise and execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="tech-services-list" id="tech-services-list">
        <div className="tech-services-container">
          <div className="tech-services-list-heading">
            <div>
              <div className="tech-services-eyebrow">
                <span />
                WHAT WE OFFER
              </div>

              <h2>
                Our areas of
                <br />
                <span>expertise.</span>
              </h2>
            </div>

            <p>
              Connected capabilities. Independent expertise. One technology
              partner for your digital journey.
            </p>
          </div>

          <div className="tech-services-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] || Workflow;

              return (
                <motion.article
                  className="tech-services-card"
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 3) * 0.1,
                  }}
                >
                  <div className="tech-services-card-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>

                    <div className="tech-services-card-icon">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                  </div>

                  <span className="tech-services-card-category">
                    {service.category}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link
                    href={service.href}
                    className="tech-services-card-link"
                    aria-label={`Explore ${service.title}`}
                  >
                    Explore service
                    <ArrowUpRight size={18} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY OUR APPROACH */}
      <section className="tech-services-benefits">
        <div className="tech-services-container tech-services-benefits-inner">
          <div className="tech-services-benefits-content">
            <div className="tech-services-eyebrow">
              <span />
              WHY OUR APPROACH
            </div>

            <h2>
              More than
              <br />
              individual services.
              <br />
              <span>A connected approach.</span>
            </h2>

            <p>
              Great digital products require more than isolated technical
              skills. We connect different disciplines to create solutions that
              work together.
            </p>

            <Link href="/process" className="tech-services-benefits-link">
              Discover our process
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="tech-services-benefits-list">
            {benefits.map((benefit, index) => (
              <motion.div
                className="tech-services-benefit-item"
                key={benefit}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <span className="tech-services-benefit-number">
                  0{index + 1}
                </span>

                <p>{benefit}</p>

                <Check size={18} strokeWidth={1.7} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tech-services-cta">
        <div className="tech-services-container tech-services-cta-inner">
          <div className="tech-services-eyebrow tech-services-eyebrow-dark">
            <span />
            LET'S BUILD TOGETHER
          </div>

          <h2>
            Have a challenge?
            <br />
            <span>We have the expertise.</span>
          </h2>

          <p>
            Tell us what you're working towards. We'll help you identify the
            right approach and the technology to get there.
          </p>

          <Link href="/get-started" className="tech-services-cta-button">
            Start a project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
