"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Rocket,
  Store,
  BriefcaseBusiness,
} from "lucide-react";
import "./SolutionsPreview.css";

const solutions = [
  {
    number: "01",
    icon: Rocket,
    title: "For Startups",
    description:
      "From an early-stage idea to a market-ready product, build the right digital foundation for your next stage.",
    link: "/solutions",
  },
  {
    number: "02",
    icon: Store,
    title: "For Small Businesses",
    description:
      "Strengthen your digital presence, simplify daily operations, and create better customer experiences.",
    link: "/solutions",
  },
  {
    number: "03",
    icon: Building2,
    title: "For Growing Businesses",
    description:
      "Connect your systems, improve processes, and build technology that supports sustainable growth.",
    link: "/solutions",
  },
  {
    number: "04",
    icon: BriefcaseBusiness,
    title: "For Enterprises",
    description:
      "Develop reliable digital solutions that address complex requirements and evolving business needs.",
    link: "/solutions",
  },
];

export default function SolutionsPreview() {
  return (
    <section className="tech-solutions-preview">
      <div className="tech-solutions-inner">
        <motion.div
          className="tech-solutions-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="tech-solutions-heading-area">
            <div className="tech-solutions-eyebrow">
              <span className="tech-solutions-eyebrow-line" />
              <span>SOLUTIONS FOR EVERY STAGE</span>
            </div>

            <h2 className="tech-solutions-heading">
              Different ambitions.
              <br />
              <span>One technology partner.</span>
            </h2>
          </div>

          <p className="tech-solutions-intro">
            Every business has a different starting point. We shape our approach
            around your goals, challenges, and the direction you want to take.
          </p>
        </motion.div>

        <div className="tech-solutions-grid">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <motion.article
                className="tech-solutions-card"
                key={solution.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
              >
                <div className="tech-solutions-card-top">
                  <span className="tech-solutions-number">
                    {solution.number}
                  </span>

                  <div className="tech-solutions-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="tech-solutions-card-content">
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                </div>

                <Link
                  href={solution.link}
                  className="tech-solutions-card-link"
                  aria-label={`Explore solutions ${solution.title}`}
                >
                  Explore solutions
                  <ArrowUpRight size={17} strokeWidth={1.8} />
                </Link>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="tech-solutions-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>
            Not sure what your business needs next?
            <span> Let's figure it out together.</span>
          </p>

          <Link href="/contact" className="tech-solutions-contact">
            Talk to our team
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
