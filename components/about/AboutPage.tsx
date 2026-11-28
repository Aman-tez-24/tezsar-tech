"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Lightbulb,
  Layers3,
  Target,
  Users,
} from "lucide-react";
import "./AboutPage.css";

const principles = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Think with purpose",
    description:
      "Every meaningful solution begins with understanding the problem and defining what success should look like.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Build with precision",
    description:
      "We bring design, engineering and technology together to create thoughtful digital experiences.",
  },
  {
    number: "03",
    icon: Target,
    title: "Focus on outcomes",
    description:
      "We measure our work by the value it creates, not simply by the technology used to build it.",
  },
  {
    number: "04",
    icon: Users,
    title: "Grow together",
    description:
      "Strong partnerships come from open communication, shared goals and a commitment to continuous improvement.",
  },
];

export default function AboutPage() {
  return (
    <main className="tech-about-page">
      {/* HERO */}
      <section className="tech-about-hero">
        <div className="tech-about-hero-glow" />

        <div className="tech-about-container tech-about-hero-inner">
          <motion.div
            className="tech-about-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="tech-about-eyebrow">
              <span />
              BEHIND THE TECHNOLOGY
            </div>

            <h1>
              We believe in
              <br />
              <span>building what</span>
              <br />
              moves us forward.
            </h1>

            <p>
              TezSar Technology brings together strategy, design and engineering
              to turn ideas into meaningful digital solutions.
            </p>

            <Link href="#tech-about-story" className="tech-about-scroll">
              Discover our story
              <ArrowDown size={17} strokeWidth={1.7} />
            </Link>
          </motion.div>

          <motion.div
            className="tech-about-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <div className="tech-about-visual-ring tech-about-ring-outer" />
            <div className="tech-about-visual-ring tech-about-ring-middle" />
            <div className="tech-about-visual-ring tech-about-ring-inner" />

            <div className="tech-about-visual-center">
              <span>T.</span>
              <small>TEZSAR TECHNOLOGY</small>
            </div>

            <div className="tech-about-visual-caption tech-about-caption-top">
              STRATEGY
            </div>
            <div className="tech-about-visual-caption tech-about-caption-right">
              ENGINEERING
            </div>
            <div className="tech-about-visual-caption tech-about-caption-bottom">
              CREATIVITY
            </div>
            <div className="tech-about-visual-caption tech-about-caption-left">
              INNOVATION
            </div>

            <span className="tech-about-visual-dot tech-about-dot-one" />
            <span className="tech-about-visual-dot tech-about-dot-two" />
          </motion.div>
        </div>

        <div className="tech-about-hero-bottom">
          <span>01 — WHO WE ARE</span>
          <span>THINK. CREATE. BUILD.</span>
        </div>
      </section>

      {/* STORY */}
      <section className="tech-about-story" id="tech-about-story">
        <div className="tech-about-container">
          <div className="tech-about-story-top">
            <div className="tech-about-eyebrow tech-about-eyebrow-dark">
              <span />
              OUR STORY
            </div>

            <span className="tech-about-section-index">01 / 04</span>
          </div>

          <div className="tech-about-story-grid">
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              Technology is only
              <br />
              powerful when it
              <br />
              <span>creates progress.</span>
            </motion.h2>

            <motion.div
              className="tech-about-story-copy"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <p>
                We see technology as a way to make ideas possible, businesses
                stronger and everyday experiences better.
              </p>

              <p>
                TezSar Technology is built around this belief. We bring together
                digital expertise and creative thinking to help businesses
                navigate challenges, develop products and create new
                opportunities.
              </p>

              <p>
                Our focus is not on following technology trends. It is on
                understanding where technology makes a difference and applying
                it with intention.
              </p>

              <Link href="/services" className="tech-about-text-link">
                Explore what we do
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="tech-about-direction">
        <div className="tech-about-container">
          <div className="tech-about-direction-heading">
            <div className="tech-about-eyebrow">
              <span />
              OUR DIRECTION
            </div>

            <h2>
              Guided by purpose.
              <br />
              <span>Driven by possibility.</span>
            </h2>
          </div>

          <div className="tech-about-direction-grid">
            <motion.article
              className="tech-about-direction-card tech-about-vision"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <span className="tech-about-card-number">01</span>
              <span className="tech-about-card-label">OUR VISION</span>

              <h3>
                Make possibilities
                <br />
                <span>more accessible.</span>
              </h3>

              <p>
                To create an ecosystem where technology, creativity and
                innovation come together to help businesses and ideas reach
                their full potential.
              </p>

              <div className="tech-about-card-decoration">
                <div />
                <div />
                <div />
              </div>
            </motion.article>

            <motion.article
              className="tech-about-direction-card tech-about-mission"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 }}
            >
              <span className="tech-about-card-number">02</span>
              <span className="tech-about-card-label">OUR MISSION</span>

              <h3>
                Turn ideas into
                <br />
                <span>meaningful outcomes.</span>
              </h3>

              <p>
                To deliver accessible, thoughtful and result-oriented solutions
                through integrated services, strong partnerships and purposeful
                execution.
              </p>

              <div className="tech-about-mission-mark">
                <span>T.</span>
                <ArrowUpRight size={24} />
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="tech-about-principles">
        <div className="tech-about-container">
          <div className="tech-about-principles-heading">
            <div>
              <div className="tech-about-eyebrow tech-about-eyebrow-dark">
                <span />
                WHAT GUIDES US
              </div>

              <h2>
                Our principles
                <br />
                <span>shape our work.</span>
              </h2>
            </div>

            <p>
              The values behind every decision, every collaboration and
              everything we build.
            </p>
          </div>

          <div className="tech-about-principles-grid">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.article
                  className="tech-about-principle-card"
                  key={principle.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                >
                  <div className="tech-about-principle-top">
                    <span>{principle.number}</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="tech-about-closing">
        <div className="tech-about-container tech-about-closing-inner">
          <div className="tech-about-eyebrow">
            <span />
            THE NEXT STEP
          </div>

          <h2>
            Let's create
            <br />
            <span>something meaningful.</span>
          </h2>

          <p>
            Have a challenge to solve or an idea worth building? We'd like to
            hear about it.
          </p>

          <Link href="/get-started" className="tech-about-closing-button">
            Start a conversation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
