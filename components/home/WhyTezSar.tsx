"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Target,
  Layers3,
  Users,
  ShieldCheck,
} from "lucide-react";
import "./WhyTezSar.css";

const strengths = [
  {
    number: "01",
    icon: Target,
    title: "Purpose Before Technology",
    description:
      "We begin with your business objectives and choose technology based on what genuinely moves them forward.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Connected Expertise",
    description:
      "Design, development, and technology work together through one coordinated approach.",
  },
  {
    number: "03",
    icon: Users,
    title: "Collaborative Partnership",
    description:
      "We value clear communication, shared decisions, and working closely with the people behind every project.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Built for the Long Term",
    description:
      "We consider reliability, maintainability, and future growth from the very beginning.",
  },
];

export default function WhyTezSar() {
  return (
    <section className="tech-why-preview">
      <div className="tech-why-inner">
        <motion.div
          className="tech-why-main"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="tech-why-copy">
            <div className="tech-why-eyebrow">
              <span className="tech-why-eyebrow-line" />
              <span>THE TEZSAR APPROACH</span>
            </div>

            <h2 className="tech-why-heading">
              More than a
              <br />
              service provider.
              <br />
              <span>A technology partner.</span>
            </h2>

            <p className="tech-why-description">
              The right technology is not just about what gets built. It is
              about understanding why it matters, how it fits your business, and
              where it can take you next.
            </p>

            <Link href="/about" className="tech-why-link">
              Get to know us
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </Link>
          </div>

          <div className="tech-why-visual" aria-hidden="true">
            <div className="tech-why-visual-glow" />
            <div className="tech-why-orbit tech-why-orbit-outer" />
            <div className="tech-why-orbit tech-why-orbit-middle" />
            <div className="tech-why-orbit tech-why-orbit-inner" />

            <div className="tech-why-center">
              <span className="tech-why-center-mark">T.</span>
              <span className="tech-why-center-label">TEZSAR</span>
              <span className="tech-why-center-subtitle">TECHNOLOGY</span>
            </div>

            <span className="tech-why-orbit-point tech-why-point-one" />
            <span className="tech-why-orbit-point tech-why-point-two" />
            <span className="tech-why-orbit-point tech-why-point-three" />
          </div>
        </motion.div>

        <div className="tech-why-strengths">
          {strengths.map((strength, index) => {
            const Icon = strength.icon;

            return (
              <motion.article
                className="tech-why-strength"
                key={strength.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="tech-why-strength-top">
                  <span>{strength.number}</span>

                  <div className="tech-why-strength-icon">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{strength.title}</h3>
                <p>{strength.description}</p>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="tech-why-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>THOUGHTFUL TECHNOLOGY. MEANINGFUL PROGRESS.</span>

          <Link href="/get-started" className="tech-why-cta">
            Build with TezSar
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
