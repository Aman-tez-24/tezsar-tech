"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Rocket,
  Store,
  BriefcaseBusiness,
  Check,
  Layers3,
  Lightbulb,
  Workflow,
} from "lucide-react";
import "./SolutionsPage.css";

const solutions = [
  {
    number: "01",
    title: "For Startups",
    subtitle: "From idea to launch.",
    description:
      "Build a strong digital foundation for your startup. From validating an idea to launching your first product, we help turn early concepts into practical digital experiences.",
    icon: Rocket,
    services: [
      "MVP and product development",
      "Website and platform development",
      "Product design and prototyping",
      "Technical consulting",
    ],
  },
  {
    number: "02",
    title: "For Small Businesses",
    subtitle: "Build your digital presence.",
    description:
      "Give your business the digital tools it needs to reach customers, streamline operations and create a stronger online presence.",
    icon: Store,
    services: [
      "Business websites",
      "Custom business applications",
      "Workflow automation",
      "Digital transformation",
    ],
  },
  {
    number: "03",
    title: "For Growing Companies",
    subtitle: "Scale with confidence.",
    description:
      "Improve existing systems, connect business processes and build scalable technology that supports your next stage of growth.",
    icon: Building2,
    services: [
      "Custom software engineering",
      "System integration",
      "Application modernization",
      "Cloud solutions",
    ],
  },
  {
    number: "04",
    title: "For Enterprises",
    subtitle: "Engineer what comes next.",
    description:
      "Address complex business requirements with structured engineering, thoughtful design and technology solutions aligned with organizational goals.",
    icon: BriefcaseBusiness,
    services: [
      "Enterprise application development",
      "Technology consulting",
      "Intelligent automation",
      "Infrastructure solutions",
    ],
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the business",
    description:
      "We begin with your goals, challenges, users and the outcomes you want to achieve.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Shape the solution",
    description:
      "We define the scope, approach and technology direction around your requirements.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Build with purpose",
    description:
      "We develop, refine and test the solution with attention to usability and quality.",
    icon: Workflow,
  },
];

export default function SolutionsPage() {
  return (
    <main className="tech-solutions-page">
      {/* HERO */}
      <section className="tech-solutions-hero">
        <div className="tech-solutions-hero-glow" />

        <div className="tech-solutions-container tech-solutions-hero-inner">
          <motion.div
            className="tech-solutions-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="tech-solutions-eyebrow">
              <span />
              SOLUTIONS FOR EVERY STAGE
            </div>

            <h1>
              Different challenges.
              <br />
              <span>One technology partner.</span>
            </h1>

            <p>
              Every business has a different journey. We bring technology,
              engineering and creativity together to help you move forward with
              clarity and confidence.
            </p>

            <div className="tech-solutions-hero-actions">
              <Link
                href="/get-started"
                className="tech-solutions-primary-button"
              >
                Discuss your project
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="#tech-solutions-types"
                className="tech-solutions-text-button"
              >
                Explore solutions
                <ArrowDown size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="tech-solutions-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <div className="tech-solutions-orbit tech-solutions-orbit-one" />
            <div className="tech-solutions-orbit tech-solutions-orbit-two" />
            <div className="tech-solutions-orbit tech-solutions-orbit-three" />

            <div className="tech-solutions-core">
              <span>T</span>
            </div>

            <div className="tech-solutions-orbit-label tech-solutions-label-one">
              Technology
            </div>

            <div className="tech-solutions-orbit-label tech-solutions-label-two">
              Engineering
            </div>

            <div className="tech-solutions-orbit-label tech-solutions-label-three">
              Growth
            </div>
          </motion.div>
        </div>

        <div className="tech-solutions-hero-bottom">
          <span>TEZSAR TECHNOLOGY</span>
          <span>BUILT AROUND YOUR BUSINESS</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="tech-solutions-intro">
        <div className="tech-solutions-container tech-solutions-intro-grid">
          <div className="tech-solutions-eyebrow tech-solutions-dark-eyebrow">
            <span />A SOLUTION-LED APPROACH
          </div>

          <div className="tech-solutions-intro-content">
            <h2>
              Your business is unique.
              <br />
              <span>Your technology should be too.</span>
            </h2>

            <p>
              We don't believe in one-size-fits-all technology. We take the time
              to understand where you are, what you need and where you want to
              go. Then we bring together the right capabilities to help you get
              there.
            </p>
          </div>
        </div>
      </section>

      {/* BUSINESS TYPES */}
      <section className="tech-solutions-types" id="tech-solutions-types">
        <div className="tech-solutions-container">
          <div className="tech-solutions-section-heading">
            <div>
              <div className="tech-solutions-eyebrow">
                <span />
                WHO WE WORK WITH
              </div>

              <h2>
                Built for your
                <br />
                <span>stage of growth.</span>
              </h2>
            </div>

            <p>
              Whether you're starting something new or improving an established
              operation, we help you find the right way forward.
            </p>
          </div>

          <div className="tech-solutions-cards">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;

              return (
                <motion.article
                  className="tech-solutions-card"
                  key={solution.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                  }}
                >
                  <div className="tech-solutions-card-top">
                    <span>{solution.number}</span>
                    <Icon size={27} strokeWidth={1.4} />
                  </div>

                  <div className="tech-solutions-card-heading">
                    <h3>{solution.title}</h3>
                    <span>{solution.subtitle}</span>
                  </div>

                  <p className="tech-solutions-card-description">
                    {solution.description}
                  </p>

                  <div className="tech-solutions-card-divider" />

                  <div className="tech-solutions-card-services">
                    {solution.services.map((item) => (
                      <div key={item}>
                        <Check size={15} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/get-started"
                    className="tech-solutions-card-link"
                  >
                    Find your solution
                    <ArrowUpRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="tech-solutions-capabilities">
        <div className="tech-solutions-container">
          <div className="tech-solutions-capabilities-grid">
            <div className="tech-solutions-capabilities-content">
              <div className="tech-solutions-eyebrow tech-solutions-dark-eyebrow">
                <span />
                CONNECTED CAPABILITIES
              </div>

              <h2>
                Everything works
                <br />
                <span>better together.</span>
              </h2>

              <p>
                Instead of approaching every requirement in isolation, we
                connect design, development and technology into a cohesive
                solution built around your objectives.
              </p>

              <Link
                href="/services"
                className="tech-solutions-capabilities-link"
              >
                Explore our services
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="tech-solutions-capabilities-visual">
              <div className="tech-solutions-capability-center">
                <span>TEZSAR</span>
                <small>TECHNOLOGY</small>
              </div>

              <div className="tech-solutions-capability-node tech-solutions-node-one">
                <Code2Icon />
                <span>Development</span>
              </div>

              <div className="tech-solutions-capability-node tech-solutions-node-two">
                <PaletteIcon />
                <span>Design</span>
              </div>

              <div className="tech-solutions-capability-node tech-solutions-node-three">
                <CpuIcon />
                <span>Technology</span>
              </div>

              <div className="tech-solutions-capability-node tech-solutions-node-four">
                <Workflow />
                <span>Automation</span>
              </div>

              <div className="tech-solutions-connector tech-solutions-connector-one" />
              <div className="tech-solutions-connector tech-solutions-connector-two" />
              <div className="tech-solutions-connector tech-solutions-connector-three" />
              <div className="tech-solutions-connector tech-solutions-connector-four" />
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="tech-solutions-approach">
        <div className="tech-solutions-container">
          <div className="tech-solutions-approach-heading">
            <div className="tech-solutions-eyebrow">
              <span />
              HOW WE APPROACH YOUR CHALLENGE
            </div>

            <h2>
              From understanding
              <br />
              <span>to meaningful outcomes.</span>
            </h2>
          </div>

          <div className="tech-solutions-approach-grid">
            {approach.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="tech-solutions-approach-card"
                  key={item.number}
                >
                  <div className="tech-solutions-approach-card-top">
                    <span>{item.number}</span>
                    <Icon size={26} strokeWidth={1.4} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className="tech-solutions-approach-footer">
            <span>DISCOVER</span>
            <span>DEFINE</span>
            <span>BUILD</span>
            <span>DELIVER</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tech-solutions-cta">
        <div className="tech-solutions-container">
          <div className="tech-solutions-eyebrow tech-solutions-dark-eyebrow">
            <span />
            YOUR NEXT STEP STARTS HERE
          </div>

          <h2>
            Let's find the right
            <br />
            <span>way forward.</span>
          </h2>

          <p>
            Tell us about your goals, your challenges or even an early idea.
            We'll work with you to explore what's possible.
          </p>

          <Link href="/get-started" className="tech-solutions-cta-button">
            Start a conversation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function Code2Icon() {
  return <Layers3 size={23} strokeWidth={1.5} />;
}

function PaletteIcon() {
  return <Lightbulb size={23} strokeWidth={1.5} />;
}

function CpuIcon() {
  return <Workflow size={23} strokeWidth={1.5} />;
}
