"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Layers3,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/lib/data/projects";
import "./ProjectDetailPage.css";

interface ProjectDetailPageProps {
  project: Project;
}

export default function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  return (
    <main className="tech-project-detail">
      {/* HERO */}
      <section className="tech-project-detail-hero">
        <div className="tech-project-detail-glow" />

        <div className="tech-project-detail-container">
          <Link href="/work" className="tech-project-detail-back">
            <ArrowLeft size={16} />
            Back to work
          </Link>

          <motion.div
            className="tech-project-detail-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="tech-project-detail-eyebrow">
              <span />
              {project.category}
            </div>

            <h1>{project.title}</h1>

            <p>{project.description}</p>

            <div className="tech-project-detail-services">
              {project.services.map((service) => (
                <span key={service}>{service}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="tech-project-detail-cover"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 90vw"
            />

            <div className="tech-project-detail-cover-overlay">
              <span>
                <Layers3 size={17} />
                TEZSAR TECHNOLOGY
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="tech-project-detail-overview">
        <div className="tech-project-detail-container tech-project-detail-overview-grid">
          <div>
            <div className="tech-project-detail-eyebrow tech-project-detail-dark-eyebrow">
              <span />
              PROJECT OVERVIEW
            </div>

            <h2>
              The idea behind
              <br />
              <span>the project.</span>
            </h2>
          </div>

          <div className="tech-project-detail-overview-content">
            <p>{project.overview}</p>

            <div className="tech-project-detail-meta">
              <div>
                <span>PROJECT CATEGORY</span>
                <strong>{project.category}</strong>
              </div>

              <div>
                <span>CORE FOCUS</span>
                <strong>{project.services.join(" · ")}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGE AND APPROACH */}
      <section className="tech-project-detail-story">
        <div className="tech-project-detail-container">
          <div className="tech-project-detail-story-heading">
            <div className="tech-project-detail-eyebrow">
              <span />
              THE THINKING
            </div>

            <h2>
              From challenge
              <br />
              <span>to thoughtful execution.</span>
            </h2>
          </div>

          <div className="tech-project-detail-story-grid">
            <motion.article
              className="tech-project-detail-story-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <span className="tech-project-detail-story-number">01</span>

              <div className="tech-project-detail-card-icon">
                <Sparkles size={22} />
              </div>

              <h3>The challenge</h3>
              <p>{project.challenge}</p>
            </motion.article>

            <motion.article
              className="tech-project-detail-story-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              <span className="tech-project-detail-story-number">02</span>

              <div className="tech-project-detail-card-icon">
                <Layers3 size={22} />
              </div>

              <h3>Our approach</h3>
              <p>{project.approach}</p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="tech-project-detail-technologies">
        <div className="tech-project-detail-container tech-project-detail-tech-grid">
          <div>
            <div className="tech-project-detail-eyebrow tech-project-detail-dark-eyebrow">
              <span />
              TECHNOLOGY STACK
            </div>

            <h2>
              The tools behind
              <br />
              <span>the experience.</span>
            </h2>

            <p>
              The technologies selected for a project should support its
              purpose, performance and long-term maintainability.
            </p>
          </div>

          <div className="tech-project-detail-tech-list">
            {project.technologies.map((technology, index) => (
              <div className="tech-project-detail-tech-item" key={technology}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{technology}</strong>
                <Check size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOME */}
      <section className="tech-project-detail-outcome">
        <div className="tech-project-detail-container tech-project-detail-outcome-inner">
          <div className="tech-project-detail-eyebrow">
            <span />
            THE OUTCOME
          </div>

          <h2>
            Built with purpose.
            <br />
            <span>Designed for progress.</span>
          </h2>

          <p>{project.outcome}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="tech-project-detail-cta">
        <div className="tech-project-detail-container">
          <div className="tech-project-detail-eyebrow tech-project-detail-dark-eyebrow">
            <span />
            YOUR NEXT IDEA
          </div>

          <h2>
            Have something
            <br />
            <span>in mind?</span>
          </h2>

          <p>Let's turn your next idea into a meaningful digital experience.</p>

          <Link href="/get-started" className="tech-project-detail-cta-button">
            Start a project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
