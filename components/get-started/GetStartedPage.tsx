"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Send,
} from "lucide-react";
import "./GetStartedPage.css";

const projectServices = [
  "Web Development",
  "Software & Product Engineering",
  "Mobile App Development",
  "UI/UX Design",
  "AI & Intelligent Automation",
  "Cloud & Infrastructure",
  "Not sure yet",
];

const budgetRanges = [
  "Not decided yet",
  "Below ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "Above ₹3,00,000",
];

const projectTimelines = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Flexible",
];

export default function GetStartedPage() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    services: [] as string[],
    budget: "",
    timeline: "",
    description: "",
  });

  const updateField = (name: string, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const toggleService = (service: string) => {
    setFormData((previous) => ({
      ...previous,
      services: previous.services.includes(service)
        ? previous.services.filter((item) => item !== service)
        : [...previous.services, service],
    }));
  };

  const nextStep = () => {
    if (step === 1 && (!formData.name.trim() || !formData.email.trim())) {
      return;
    }

    if (step === 2 && formData.services.length === 0) {
      return;
    }

    setStep((previous) => Math.min(previous + 1, 3));
  };

  const previousStep = () => {
    setStep((previous) => Math.max(previous - 1, 1));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.description.trim()) {
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          projectType: formData.services.join(", "),
          message: formData.description,
          enquiryType: "Project enquiry",
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit the project enquiry.");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="tech-start-page">
      {/* HERO */}
      <section className="tech-start-hero">
        <div className="tech-start-hero-glow" />

        <div className="tech-start-container tech-start-hero-inner">
          <motion.div
            className="tech-start-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <div className="tech-start-eyebrow">
              <span />
              START A PROJECT
            </div>

            <h1>
              Let's turn your
              <br />
              <span>next idea</span> into reality.
            </h1>

            <p>
              Tell us what you're looking to build. We'll learn about your
              goals, understand your requirements and explore how we can bring
              your vision to life.
            </p>

            <div className="tech-start-hero-points">
              <span>
                <Check size={14} />
                Share your requirements
              </span>

              <span>
                <Check size={14} />
                Explore the right approach
              </span>

              <span>
                <Check size={14} />
                Plan your next steps
              </span>
            </div>
          </motion.div>

          <motion.div
            className="tech-start-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            aria-hidden="true"
          >
            <div className="tech-start-orbit tech-start-orbit-one" />
            <div className="tech-start-orbit tech-start-orbit-two" />
            <div className="tech-start-orbit tech-start-orbit-three" />

            <div className="tech-start-orbit-core">
              <span>T.</span>
            </div>

            <div className="tech-start-orbit-caption">
              <span />
              IDEAS INTO IMPACT
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECT FORM */}
      <section className="tech-start-form-section">
        <div className="tech-start-container tech-start-form-layout">
          <aside className="tech-start-sidebar">
            <div className="tech-start-eyebrow tech-start-dark-eyebrow">
              <span />
              PROJECT ENQUIRY
            </div>

            <h2>
              A little about
              <br />
              <span>your vision.</span>
            </h2>

            <p>
              Every project starts somewhere. Answer a few questions to help us
              understand what you're planning.
            </p>

            <div className="tech-start-progress">
              <div className="tech-start-progress-heading">
                <span>YOUR PROGRESS</span>
                <strong>0{step} / 03</strong>
              </div>

              <div className="tech-start-progress-track">
                <span
                  style={{
                    width: `${(step / 3) * 100}%`,
                  }}
                />
              </div>

              <div className="tech-start-step-list">
                {[
                  { number: "01", title: "Your details" },
                  { number: "02", title: "Project overview" },
                  { number: "03", title: "Project brief" },
                ].map((item, index) => (
                  <div
                    className={`tech-start-step-item ${
                      step === index + 1 ? "active" : ""
                    } ${step > index + 1 ? "completed" : ""}`}
                    key={item.number}
                  >
                    <div className="tech-start-step-number">
                      {step > index + 1 ? <Check size={14} /> : item.number}
                    </div>

                    <span>{item.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-start-sidebar-note">
              <span>NEED HELP?</span>
              <p>
                Prefer a direct conversation? Reach out to us and we'll be happy
                to discuss your idea.
              </p>
              <a href="mailto:hello@tezsar.in">
                hello@tezsar.in
                <ArrowUpRight size={15} />
              </a>
            </div>
          </aside>

          <div className="tech-start-form-card">
            {status === "success" ? (
              <motion.div
                className="tech-start-success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="tech-start-success-icon">
                  <CheckCircle2 size={38} />
                </div>

                <span>ENQUIRY SUBMITTED</span>

                <h2>
                  Thank you for
                  <br />
                  getting in touch.
                </h2>

                <p>
                  We've received your project enquiry. Your next step starts
                  here, and we look forward to exploring your idea.
                </p>

                <Link href="/" className="tech-start-success-link">
                  Back to home
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>
            ) : (
              <>
                <div className="tech-start-form-top">
                  <div>
                    <span>LET'S GET TO KNOW YOUR PROJECT</span>
                    <h3>
                      {step === 1 && "First, tell us about yourself."}
                      {step === 2 && "What are you looking to build?"}
                      {step === 3 && "Let's understand your vision."}
                    </h3>
                  </div>

                  <span className="tech-start-form-step">STEP 0{step}</span>
                </div>

                <form onSubmit={handleSubmit}>
                  {step === 1 && (
                    <motion.div
                      className="tech-start-fields"
                      key="step-one"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="tech-start-fields-description">
                        Let's start with a few details so we know who we're
                        speaking with.
                      </p>

                      <div className="tech-start-field">
                        <label htmlFor="tech-start-name">Full name *</label>

                        <input
                          id="tech-start-name"
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(event) =>
                            updateField("name", event.target.value)
                          }
                          required
                        />
                      </div>

                      <div className="tech-start-field">
                        <label htmlFor="tech-start-email">
                          Email address *
                        </label>

                        <input
                          id="tech-start-email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(event) =>
                            updateField("email", event.target.value)
                          }
                          required
                        />
                      </div>

                      <div className="tech-start-field">
                        <label htmlFor="tech-start-company">
                          Company / Organization
                        </label>

                        <input
                          id="tech-start-company"
                          type="text"
                          placeholder="Your company or organization"
                          value={formData.company}
                          onChange={(event) =>
                            updateField("company", event.target.value)
                          }
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      className="tech-start-fields"
                      key="step-two"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="tech-start-fields-description">
                        Choose the services that best describe what you need.
                        You can select more than one.
                      </p>

                      <div className="tech-start-service-grid">
                        {projectServices.map((service) => {
                          const selected = formData.services.includes(service);

                          return (
                            <button
                              type="button"
                              key={service}
                              className={`tech-start-service-option ${
                                selected ? "selected" : ""
                              }`}
                              onClick={() => toggleService(service)}
                              aria-pressed={selected}
                            >
                              <span className="tech-start-service-check">
                                {selected && <Check size={13} />}
                              </span>

                              <span>{service}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="tech-start-field">
                        <label htmlFor="tech-start-budget">
                          Estimated project budget
                        </label>

                        <select
                          id="tech-start-budget"
                          value={formData.budget}
                          onChange={(event) =>
                            updateField("budget", event.target.value)
                          }
                        >
                          <option value="">Select a budget range</option>

                          {budgetRanges.map((range) => (
                            <option value={range} key={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="tech-start-field">
                        <label htmlFor="tech-start-timeline">
                          Expected timeline
                        </label>

                        <select
                          id="tech-start-timeline"
                          value={formData.timeline}
                          onChange={(event) =>
                            updateField("timeline", event.target.value)
                          }
                        >
                          <option value="">Select a timeline</option>

                          {projectTimelines.map((timeline) => (
                            <option value={timeline} key={timeline}>
                              {timeline}
                            </option>
                          ))}
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      className="tech-start-fields"
                      key="step-three"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="tech-start-fields-description">
                        Give us an overview of your idea, what you want to
                        achieve and any requirements you already have.
                      </p>

                      <div className="tech-start-project-summary">
                        <span>SELECTED SERVICES</span>
                        <div>
                          {formData.services.map((service) => (
                            <span key={service}>{service}</span>
                          ))}
                        </div>
                      </div>

                      <div className="tech-start-field">
                        <label htmlFor="tech-start-description">
                          Project description *
                        </label>

                        <textarea
                          id="tech-start-description"
                          rows={7}
                          placeholder="Tell us about your idea, goals, target audience, features or any other details..."
                          value={formData.description}
                          onChange={(event) =>
                            updateField("description", event.target.value)
                          }
                          required
                        />
                      </div>
                    </motion.div>
                  )}

                  {status === "error" && (
                    <p className="tech-start-error" role="alert">
                      We couldn't submit your enquiry. Please try again or email
                      hello@tezsar.in.
                    </p>
                  )}

                  <div className="tech-start-form-actions">
                    {step > 1 ? (
                      <button
                        type="button"
                        className="tech-start-back-button"
                        onClick={previousStep}
                      >
                        <ArrowLeft size={16} />
                        Back
                      </button>
                    ) : (
                      <Link href="/" className="tech-start-back-button">
                        <ArrowLeft size={16} />
                        Home
                      </Link>
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        className="tech-start-next-button"
                        onClick={nextStep}
                        disabled={
                          (step === 1 &&
                            (!formData.name.trim() ||
                              !formData.email.trim())) ||
                          (step === 2 && formData.services.length === 0)
                        }
                      >
                        Continue
                        <ArrowRight size={17} />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="tech-start-next-button"
                        disabled={
                          status === "loading" || !formData.description.trim()
                        }
                      >
                        {status === "loading" ? (
                          "Submitting..."
                        ) : (
                          <>
                            Submit enquiry
                            <Send size={16} />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </form>

                <p className="tech-start-privacy-note">
                  Your information will only be used to respond to your enquiry.
                  Read our <Link href="/privacy-policy">Privacy Policy</Link>.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
