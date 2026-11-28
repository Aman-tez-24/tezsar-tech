"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Search,
  PencilRuler,
  Code2,
  Rocket,
} from "lucide-react";
import "./ProcessPreview.css";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand the opportunity",
    description:
      "We start by understanding your business, goals, audience, and challenges to establish a clear direction.",
    icon: Search,
  },
  {
    number: "02",
    title: "Define",
    subtitle: "Shape the right approach",
    description:
      "We translate requirements into a thoughtful strategy, project scope, and practical roadmap.",
    icon: PencilRuler,
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Turn plans into progress",
    description:
      "Our team brings design and engineering together to develop, test, and refine your solution.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    subtitle: "Launch with confidence",
    description:
      "We prepare your solution for launch and help you move forward with a foundation built for growth.",
    icon: Rocket,
  },
];

export default function ProcessPreview() {
  return (
    <section className="tech-process-preview">
      <div className="tech-process-inner">
        <motion.div
          className="tech-process-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="tech-process-heading-area">
            <div className="tech-process-eyebrow">
              <span className="tech-process-eyebrow-line" />
              <span>HOW WE WORK</span>
            </div>

            <h2 className="tech-process-heading">
              Clarity in every step.
              <br />
              <span>Purpose in every detail.</span>
            </h2>
          </div>

          <div className="tech-process-header-side">
            <p>
              Good outcomes come from a thoughtful process. We keep
              collaboration clear, decisions purposeful, and progress focused on
              what matters.
            </p>

            <Link href="/process" className="tech-process-link">
              Explore our process
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </Link>
          </div>
        </motion.div>

        <div className="tech-process-timeline">
          <div className="tech-process-track" />

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="tech-process-step"
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <div className="tech-process-step-top">
                  <span className="tech-process-step-number">
                    {step.number}
                  </span>

                  <div className="tech-process-step-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="tech-process-step-content">
                  <span className="tech-process-step-subtitle">
                    {step.subtitle}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="tech-process-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="tech-process-bottom-copy">
            <div className="tech-process-bottom-icon">
              <MessageCircle size={20} strokeWidth={1.5} />
            </div>

            <p>
              Have a challenge in mind?
              <span> Let's start with a conversation.</span>
            </p>
          </div>

          <Link href="/get-started" className="tech-process-cta">
            Start a project
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
