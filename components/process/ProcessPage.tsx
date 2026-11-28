"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Search,
  Compass,
  Code2,
  Rocket,
  Check,
  Lightbulb,
  Layers3,
  Target,
} from "lucide-react";
import "./ProcessPage.css";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understanding the bigger picture",
    description:
      "We begin by understanding your business, goals, audience and challenges. This gives us the context to identify what needs to be built and why it matters.",
    activities: [
      "Initial consultation",
      "Business and requirement analysis",
      "Audience understanding",
      "Opportunity identification",
    ],
    icon: Search,
  },
  {
    number: "02",
    title: "Define",
    subtitle: "Turning ideas into a clear direction",
    description:
      "With a shared understanding in place, we define the project scope, structure, priorities and experience. Every important decision gets a clear purpose.",
    activities: [
      "Project scope and planning",
      "Feature prioritization",
      "Technical direction",
      "Experience and design planning",
    ],
    icon: Compass,
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Bringing the solution to life",
    description:
      "Our team turns the plan into a working digital solution through thoughtful design, engineering, testing and continuous refinement.",
    activities: [
      "Interface and experience development",
      "Software engineering",
      "Integration and implementation",
      "Testing and refinement",
    ],
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    subtitle: "Moving from development to deployment",
    description:
      "We prepare the solution for launch, review the final experience and help ensure everything is ready for its intended use.",
    activities: [
      "Final quality checks",
      "Deployment preparation",
      "Launch and handover",
      "Next-step recommendations",
    ],
    icon: Rocket,
  },
];

const principles = [
  {
    icon: Target,
    title: "Clarity first",
    description:
      "We establish clear goals and expectations before moving into execution.",
  },
  {
    icon: Layers3,
    title: "Built with purpose",
    description:
      "Every design and engineering decision should serve a meaningful objective.",
  },
  {
    icon: Lightbulb,
    title: "Continuous improvement",
    description:
      "We refine ideas and solutions through feedback, testing and thoughtful iteration.",
  },
];

export default function ProcessPage() {
  return (
    <main className="tech-process-page">
      {/* HERO */}
      <section className="tech-process-hero">
        <div className="tech-process-hero-glow" />

        <div className="tech-process-container tech-process-hero-inner">
          <motion.div
            className="tech-process-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="tech-process-eyebrow">
              <span />
              OUR PROCESS
            </div>

            <h1>
              A thoughtful process.
              <br />
              <span>Meaningful outcomes.</span>
            </h1>

            <p>
              Great digital solutions don't happen by accident. They are shaped
              through understanding, planning, purposeful engineering and
              continuous refinement.
            </p>

            <Link href="#tech-process-steps" className="tech-process-hero-link">
              Explore how we work
              <ArrowDown size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="tech-process-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <div className="tech-process-orbit tech-process-orbit-one" />
            <div className="tech-process-orbit tech-process-orbit-two" />
            <div className="tech-process-orbit tech-process-orbit-three" />

            <div className="tech-process-orbit-center">
              <Layers3 size={45} strokeWidth={1.2} />
            </div>

            <span className="tech-process-orbit-label tech-process-label-one">
              DISCOVER
            </span>
            <span className="tech-process-orbit-label tech-process-label-two">
              DEFINE
            </span>
            <span className="tech-process-orbit-label tech-process-label-three">
              BUILD
            </span>
            <span className="tech-process-orbit-label tech-process-label-four">
              DELIVER
            </span>
          </motion.div>
        </div>

        <div className="tech-process-hero-bottom">
          <span>TEZSAR TECHNOLOGY</span>
          <span>FROM FIRST CONVERSATION TO FINAL DELIVERY</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="tech-process-intro">
        <div className="tech-process-container tech-process-intro-grid">
          <div className="tech-process-eyebrow tech-process-dark-eyebrow">
            <span />
            HOW WE APPROACH EVERY PROJECT
          </div>

          <div>
            <h2>
              Good work begins
              <br />
              with <span>understanding.</span>
            </h2>

            <p>
              Every project has its own goals, challenges and possibilities. Our
              process creates a shared direction, keeps decisions purposeful and
              helps transform an initial idea into a meaningful digital
              solution.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="tech-process-steps" id="tech-process-steps">
        <div className="tech-process-container">
          <div className="tech-process-section-heading">
            <div className="tech-process-eyebrow">
              <span />
              THE FOUR STAGES
            </div>

            <h2>
              From possibility
              <br />
              <span>to reality.</span>
            </h2>

            <p>
              A structured approach that keeps the project focused,
              collaborative and moving in the right direction.
            </p>
          </div>

          <div className="tech-process-timeline">
            <div className="tech-process-timeline-line" />

            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  className="tech-process-step"
                  key={step.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                >
                  <div className="tech-process-step-marker">
                    <span>{step.number}</span>
                  </div>

                  <div className="tech-process-step-content">
                    <div className="tech-process-step-icon">
                      <Icon size={25} strokeWidth={1.5} />
                    </div>

                    <div className="tech-process-step-heading">
                      <span>{step.subtitle}</span>
                      <h3>{step.title}</h3>
                    </div>

                    <p>{step.description}</p>

                    <div className="tech-process-step-activities">
                      {step.activities.map((activity) => (
                        <div key={activity}>
                          <Check size={15} />
                          <span>{activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="tech-process-principles">
        <div className="tech-process-container">
          <div className="tech-process-principles-heading">
            <div className="tech-process-eyebrow tech-process-dark-eyebrow">
              <span />
              WHAT GUIDES US
            </div>

            <h2>
              The principles behind
              <br />
              <span>the process.</span>
            </h2>
          </div>

          <div className="tech-process-principles-grid">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.article
                  className="tech-process-principle-card"
                  key={principle.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="tech-process-principle-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COLLABORATION */}
      <section className="tech-process-collaboration">
        <div className="tech-process-container tech-process-collaboration-grid">
          <div className="tech-process-collaboration-content">
            <div className="tech-process-eyebrow">
              <span />
              BUILT TOGETHER
            </div>

            <h2>
              Better outcomes
              <br />
              come from <span>collaboration.</span>
            </h2>

            <p>
              We believe the strongest solutions emerge when ideas, expertise
              and feedback come together. We keep communication open and make
              collaboration part of every stage.
            </p>
          </div>

          <div className="tech-process-collaboration-visual">
            <div className="tech-process-collab-ring tech-process-collab-ring-one" />
            <div className="tech-process-collab-ring tech-process-collab-ring-two" />

            <div className="tech-process-collab-node tech-process-collab-node-one">
              IDEAS
            </div>

            <div className="tech-process-collab-node tech-process-collab-node-two">
              EXPERTISE
            </div>

            <div className="tech-process-collab-node tech-process-collab-node-three">
              FEEDBACK
            </div>

            <div className="tech-process-collab-center">
              <Layers3 size={30} />
              <span>TOGETHER</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tech-process-cta">
        <div className="tech-process-container">
          <div className="tech-process-eyebrow tech-process-dark-eyebrow">
            <span />
            LET'S GET STARTED
          </div>

          <h2>
            Have an idea?
            <br />
            <span>Let's shape it together.</span>
          </h2>

          <p>
            Tell us what you're working towards. We'll help you find a
            thoughtful way to move forward.
          </p>

          <Link href="/get-started" className="tech-process-cta-button">
            Start a project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
