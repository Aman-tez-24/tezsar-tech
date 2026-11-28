"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./FeaturedWork.css";

const projects = [
  {
    number: "01",
    name: "Digital Experiences",
    category: "WEB DEVELOPMENT",
    description:
      "Modern web platforms designed to create stronger digital experiences and meaningful customer interactions.",
    image: "/images/projects/project-01.jpg",
    href: "/work",
  },
  {
    number: "02",
    name: "Intelligent Solutions",
    category: "SOFTWARE ENGINEERING",
    description:
      "Purpose-built software solutions that simplify processes and help businesses work smarter.",
    image: "/images/projects/project-02.jpg",
    href: "/work",
  },
  {
    number: "03",
    name: "Connected Products",
    category: "PRODUCT DEVELOPMENT",
    description:
      "Thoughtful digital products that bring together functionality, usability, and technology.",
    image: "/images/projects/project-03.jpg",
    href: "/work",
  },
];

export default function FeaturedWork() {
  return (
    <section className="tech-work-preview">
      <div className="tech-work-inner">
        <motion.div
          className="tech-work-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="tech-work-heading-area">
            <div className="tech-work-eyebrow">
              <span className="tech-work-eyebrow-line" />
              <span>SELECTED WORK</span>
            </div>

            <h2 className="tech-work-heading">
              Ideas into
              <br />
              <span>something real.</span>
            </h2>
          </div>

          <div className="tech-work-header-side">
            <p className="tech-work-intro">
              Every project begins with a challenge and an opportunity. We bring
              together design and engineering to turn ideas into purposeful
              digital experiences.
            </p>

            <Link href="/work" className="tech-work-all-link">
              Explore our work
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </Link>
          </div>
        </motion.div>

        <div className="tech-work-grid">
          {projects.map((project, index) => (
            <motion.article
              className="tech-work-card"
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
            >
              <Link
                href={project.href}
                className="tech-work-card-link"
                aria-label={`Explore ${project.name}`}
              >
                <div className="tech-work-image-wrap">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="tech-work-image"
                  />

                  <div className="tech-work-image-overlay" />

                  <span className="tech-work-project-number">
                    {project.number}
                  </span>

                  <span className="tech-work-image-arrow">
                    <ArrowUpRight size={21} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="tech-work-card-content">
                  <span className="tech-work-category">{project.category}</span>

                  <h3 className="tech-work-project-name">{project.name}</h3>

                  <p className="tech-work-project-description">
                    {project.description}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="tech-work-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>GOOD WORK STARTS WITH A GOOD CONVERSATION.</span>

          <Link href="/get-started" className="tech-work-cta">
            Have a project in mind?
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
