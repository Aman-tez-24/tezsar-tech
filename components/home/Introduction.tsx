"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import "./Introduction.css";

export default function Introduction() {
  return (
    <section className="tech-intro" id="tech-introduction">
      <div className="tech-intro-inner">
        <motion.div
          className="tech-intro-top"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="tech-intro-label">
            <span className="tech-intro-label-line" />
            <span>WHO WE ARE</span>
          </div>

          <span className="tech-intro-index">01 / INTRODUCTION</span>
        </motion.div>

        <div className="tech-intro-content">
          <motion.div
            className="tech-intro-heading-wrap"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="tech-intro-heading">
              Technology should
              <br />
              move your <span>business forward.</span>
            </h2>
          </motion.div>

          <motion.div
            className="tech-intro-description-wrap"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="tech-intro-description">
              At TezSar Technology, we bring together strategy, design, and
              engineering to create meaningful digital solutions. From building
              a strong digital presence to developing complex software products,
              we help turn business challenges into opportunities.
            </p>

            <p className="tech-intro-description-secondary">
              We believe great technology is not just about what gets built. It
              is about the value it creates, the problems it solves, and the
              possibilities it unlocks.
            </p>

            <Link href="/about" className="tech-intro-link">
              Discover TezSar Technology
              <span className="tech-intro-link-icon">
                <ArrowUpRight size={17} strokeWidth={1.8} />
              </span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="tech-intro-bottom"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="tech-intro-bottom-item">
            <span className="tech-intro-bottom-number">01</span>
            <span className="tech-intro-bottom-text">THINK WITH PURPOSE</span>
          </div>

          <div className="tech-intro-bottom-item">
            <span className="tech-intro-bottom-number">02</span>
            <span className="tech-intro-bottom-text">BUILD WITH PRECISION</span>
          </div>

          <div className="tech-intro-bottom-item">
            <span className="tech-intro-bottom-number">03</span>
            <span className="tech-intro-bottom-text">CREATE REAL VALUE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
