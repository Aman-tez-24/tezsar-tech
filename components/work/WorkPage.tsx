"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Layers3, Sparkles } from "lucide-react";
import { featuredProjects } from "@/lib/data/projects";
import "./WorkPage.css";

export default function WorkPage() {
  return (
    <main className="tech-work-page">
      {/* HERO */}
      <section className="tech-work-hero">
        <div className="tech-work-hero-glow" />

        <div className="tech-work-container tech-work-hero-inner">
          <motion.div
            className="tech-work-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="tech-work-eyebrow">
              <span />
              OUR WORK
            </div>

            <h1>
              Ideas shaped into
              <br />
              <span>digital experiences.</span>
            </h1>

            <p>
              A closer look at the ideas, engineering and creative thinking that
              shape the digital solutions we build.
            </p>

            <Link href="#tech-work-projects" className="tech-work-hero-link">
              Explore selected work
              <ArrowDown size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="tech-work-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <div className="tech-work-visual-ring tech-work-ring-one" />
            <div className="tech-work-visual-ring tech-work-ring-two" />
            <div className="tech-work-visual-ring tech-work-ring-three" />

            <div className="tech-work-visual-core">
              <Layers3 size={48} strokeWidth={1.2} />
            </div>

            <div className="tech-work-visual-label">
              <Sparkles size={14} />
              Ideas into impact
            </div>
          </motion.div>
        </div>

        <div className="tech-work-hero-bottom">
          <span>TEZSAR TECHNOLOGY</span>
          <span>THOUGHTFUL DESIGN. PURPOSEFUL ENGINEERING.</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="tech-work-intro">
        <div className="tech-work-container tech-work-intro-grid">
          <div className="tech-work-eyebrow tech-work-dark-eyebrow">
            <span />
            OUR APPROACH
          </div>

          <div>
            <h2>
              Every project starts
              <br />
              with a <span>purpose.</span>
            </h2>

            <p>
              We approach every challenge with curiosity, thoughtful planning
              and a focus on creating useful digital experiences. Our work
              reflects a combination of technology, design and practical
              problem-solving.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="tech-work-projects" id="tech-work-projects">
        <div className="tech-work-container">
          <div className="tech-work-projects-heading">
            <div>
              <div className="tech-work-eyebrow">
                <span />
                SELECTED PROJECTS
              </div>

              <h2>
                A collection of
                <br />
                <span>what we create.</span>
              </h2>
            </div>

            <p>
              Explore projects that demonstrate our approach to building digital
              products, platforms and connected experiences.
            </p>
          </div>

          <div className="tech-work-project-grid">
            {featuredProjects.map((project, index) => (
              <motion.article
                className="tech-work-project-card"
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: (index % 2) * 0.1,
                }}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="tech-work-project-image-link"
                >
                  <div className="tech-work-project-image">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />

                    <div className="tech-work-project-image-overlay">
                      <span>
                        View project
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="tech-work-project-info">
                  <div className="tech-work-project-meta">
                    <span>{project.category}</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="tech-work-project-title-row">
                    <h3>{project.title}</h3>

                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`View ${project.title}`}
                    >
                      <ArrowUpRight size={19} />
                    </Link>
                  </div>

                  <p>{project.description}</p>

                  <div className="tech-work-project-tags">
                    {project.technologies.slice(0, 3).map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT PHILOSOPHY */}
      <section className="tech-work-philosophy">
        <div className="tech-work-container tech-work-philosophy-grid">
          <div className="tech-work-philosophy-content">
            <div className="tech-work-eyebrow tech-work-dark-eyebrow">
              <span />
              BEYOND THE SCREEN
            </div>

            <h2>
              Technology should
              <br />
              <span>create progress.</span>
            </h2>

            <p>
              We believe good digital work goes beyond appearance. It should
              solve real problems, make processes easier and create experiences
              that people can rely on.
            </p>

            <Link href="/process" className="tech-work-philosophy-link">
              Discover our process
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="tech-work-philosophy-visual">
            <div className="tech-work-philosophy-shape tech-work-shape-one" />
            <div className="tech-work-philosophy-shape tech-work-shape-two" />
            <div className="tech-work-philosophy-shape tech-work-shape-three" />

            <div className="tech-work-philosophy-center">
              <span>IDEAS</span>
              <ArrowDown size={19} />
              <span>IMPACT</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tech-work-cta">
        <div className="tech-work-container">
          <div className="tech-work-eyebrow tech-work-dark-eyebrow">
            <span />
            HAVE AN IDEA?
          </div>

          <h2>
            Let's make your
            <br />
            <span>next project happen.</span>
          </h2>

          <p>
            Have a concept, a challenge or a product in mind? Let's explore what
            we can build together.
          </p>

          <Link href="/get-started" className="tech-work-cta-button">
            Start a project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
