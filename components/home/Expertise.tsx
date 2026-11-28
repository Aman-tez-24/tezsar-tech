"use client";

import { motion } from "framer-motion";
import {
  Layers3,
  Gauge,
  ShieldCheck,
  Lightbulb,
  Workflow,
  Target,
} from "lucide-react";
import "./Expertise.css";

const expertiseAreas = [
  {
    number: "01",
    title: "Modern Engineering",
    description:
      "We use modern development practices and technologies to build dependable digital products that are ready to evolve.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Performance & Scale",
    description:
      "We focus on speed, efficiency, and scalable architecture so your technology can grow alongside your business.",
    icon: Gauge,
  },
  {
    number: "03",
    title: "Security & Reliability",
    description:
      "We consider security, stability, and maintainability throughout the development process.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Creative Problem Solving",
    description:
      "We combine technical thinking with creative exploration to approach challenges from new perspectives.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Connected Systems",
    description:
      "We build solutions that work together, connecting platforms, tools, and workflows into cohesive systems.",
    icon: Workflow,
  },
  {
    number: "06",
    title: "Purpose-Driven Delivery",
    description:
      "We keep business objectives at the centre of every decision, focusing on outcomes that create lasting value.",
    icon: Target,
  },
];

export default function Expertise() {
  return (
    <section className="tech-expertise">
      <div className="tech-expertise-inner">
        <motion.div
          className="tech-expertise-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="tech-expertise-heading-area">
            <div className="tech-expertise-eyebrow">
              <span className="tech-expertise-eyebrow-line" />
              <span>OUR EXPERTISE</span>
            </div>

            <h2 className="tech-expertise-heading">
              The thinking behind
              <br />
              <span>better technology.</span>
            </h2>
          </div>

          <p className="tech-expertise-intro">
            Great digital solutions require more than technical skills. They
            require thoughtful decisions, strong execution, and an understanding
            of what matters to your business.
          </p>
        </motion.div>

        <div className="tech-expertise-grid">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.article
                className="tech-expertise-item"
                key={area.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.1,
                }}
              >
                <div className="tech-expertise-item-top">
                  <span className="tech-expertise-number">{area.number}</span>

                  <span className="tech-expertise-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                </div>

                <h3 className="tech-expertise-item-title">{area.title}</h3>

                <p className="tech-expertise-item-description">
                  {area.description}
                </p>

                <div className="tech-expertise-item-line" />
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="tech-expertise-statement"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="tech-expertise-statement-mark">“</span>

          <p>
            We don't just focus on building technology.
            <span> We focus on building technology that matters.</span>
          </p>

          <span className="tech-expertise-statement-caption">
            THE TEZSAR APPROACH
          </span>
        </motion.div>
      </div>
    </section>
  );
}
