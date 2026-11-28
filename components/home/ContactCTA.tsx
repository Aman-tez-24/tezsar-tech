"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MoveUpRight } from "lucide-react";
import "./ContactCTA.css";

export default function ContactCTA() {
  return (
    <section className="tech-contact-cta">
      <div className="tech-contact-cta-inner">
        <motion.div
          className="tech-contact-cta-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <div className="tech-contact-cta-eyebrow">
            <span className="tech-contact-cta-eyebrow-line" />
            <span>YOUR NEXT CHAPTER STARTS HERE</span>
          </div>

          <h2 className="tech-contact-cta-heading">
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p className="tech-contact-cta-description">
            Whether you're starting something new or looking to take your
            business further, let's explore what we can build together.
          </p>

          <div className="tech-contact-cta-actions">
            <Link href="/get-started" className="tech-contact-cta-primary">
              Start a project
              <ArrowUpRight size={18} strokeWidth={1.8} />
            </Link>

            <Link href="/contact" className="tech-contact-cta-secondary">
              <Mail size={17} strokeWidth={1.7} />
              Get in touch
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="tech-contact-cta-decoration"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="tech-contact-cta-circle tech-contact-cta-circle-outer" />
          <div className="tech-contact-cta-circle tech-contact-cta-circle-middle" />
          <div className="tech-contact-cta-circle tech-contact-cta-circle-inner" />

          <div className="tech-contact-cta-mark">
            <span>T.</span>
            <MoveUpRight size={25} strokeWidth={1.3} />
          </div>

          <span className="tech-contact-cta-orbit-dot" />
        </motion.div>

        <div className="tech-contact-cta-bottom">
          <span>THINK. CREATE. BUILD. MOVE FORWARD.</span>
          <span>TEZSAR TECHNOLOGY</span>
        </div>
      </div>
    </section>
  );
}
