"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="tech-hero">
      <div className="tech-hero-background">
        <div className="tech-hero-glow tech-hero-glow-one" />
        <div className="tech-hero-glow tech-hero-glow-two" />
        <div className="tech-hero-grid" />
      </div>

      <div className="tech-hero-inner">
        <motion.div
          className="tech-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="tech-hero-eyebrow">
            <span className="tech-hero-eyebrow-line" />
            <span>TEZSAR TECHNOLOGY</span>
            <span className="tech-hero-eyebrow-dot" />
            <span>ENGINEERING WHAT COMES NEXT</span>
          </div>

          <h1 className="tech-hero-heading">
            Turning bold ideas
            <br />
            into <span>digital reality.</span>
          </h1>

          <p className="tech-hero-description">
            We design, engineer, and build digital experiences and technology
            solutions that help businesses move forward with confidence.
          </p>

          <div className="tech-hero-actions">
            <Link href="/get-started" className="tech-hero-primary-button">
              Start a Project
              <ArrowUpRight size={18} strokeWidth={1.8} />
            </Link>

            <Link href="/services" className="tech-hero-secondary-button">
              Explore Our Services
            </Link>
          </div>

          <div className="tech-hero-bottom-note">
            <span className="tech-hero-note-line" />
            <span>Technology. Creativity. Possibility.</span>
          </div>
        </motion.div>

        <motion.div
          className="tech-hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
        >
          <div className="tech-hero-orbit tech-hero-orbit-outer" />
          <div className="tech-hero-orbit tech-hero-orbit-inner" />

          <div className="tech-hero-visual-center">
            <div className="tech-hero-center-ring">
              <div className="tech-hero-center-core">
                <span className="tech-hero-center-mark">T.</span>
              </div>
            </div>
            <span className="tech-hero-center-label">BUILD WHAT'S NEXT</span>
          </div>

          <div className="tech-hero-orbit-item tech-hero-orbit-item-one">
            <span className="tech-hero-orbit-number">01</span>
            <span>ENGINEERING</span>
          </div>

          <div className="tech-hero-orbit-item tech-hero-orbit-item-two">
            <span className="tech-hero-orbit-number">02</span>
            <span>INNOVATION</span>
          </div>

          <div className="tech-hero-orbit-item tech-hero-orbit-item-three">
            <span className="tech-hero-orbit-number">03</span>
            <span>EXPERIENCE</span>
          </div>

          <div className="tech-hero-orbit-point tech-hero-point-one" />
          <div className="tech-hero-orbit-point tech-hero-point-two" />
          <div className="tech-hero-orbit-point tech-hero-point-three" />
        </motion.div>
      </div>

      <Link href="#tech-introduction" className="tech-hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} strokeWidth={1.7} />
      </Link>

      <div className="tech-hero-index">
        <span>01</span>
        <span className="tech-hero-index-divider" />
        <span>10</span>
      </div>
    </section>
  );
}
