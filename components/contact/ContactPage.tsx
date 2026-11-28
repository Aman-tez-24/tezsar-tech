"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import "./ContactPage.css";

const contactDetails = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "hello@tezsar.in",
    href: "mailto:hello@tezsar.in",
  },
  {
    icon: MapPin,
    label: "LOCATION",
    value: "Andhra Pradesh, India",
    href: null,
  },
  {
    icon: Clock,
    label: "WORKING HOURS",
    value: "Monday – Saturday",
    href: null,
  },
];

const projectTypes = [
  "Web Development",
  "Software & Product Engineering",
  "Mobile App Development",
  "UI/UX Design",
  "AI & Intelligent Automation",
  "Cloud & Infrastructure",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "success" | "error" | "loading"
  >("idle");

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to submit your message.");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        projectType: "",
        budget: "",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="tech-contact-page">
      {/* HERO */}
      <section className="tech-contact-hero">
        <div className="tech-contact-hero-glow" />

        <div className="tech-contact-container tech-contact-hero-inner">
          <motion.div
            className="tech-contact-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="tech-contact-eyebrow">
              <span />
              GET IN TOUCH
            </div>

            <h1>
              Every great idea
              <br />
              starts with a <span>conversation.</span>
            </h1>

            <p>
              Whether you have a clear project in mind or are exploring
              possibilities, we'd love to hear what you're working towards.
            </p>

            <Link href="#tech-contact-form" className="tech-contact-hero-link">
              Tell us about your idea
              <ArrowDown size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="tech-contact-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <div className="tech-contact-visual-ring tech-contact-ring-one" />
            <div className="tech-contact-visual-ring tech-contact-ring-two" />
            <div className="tech-contact-visual-ring tech-contact-ring-three" />

            <div className="tech-contact-visual-core">
              <MessageCircle size={45} strokeWidth={1.3} />
            </div>

            <div className="tech-contact-visual-label">
              <span />
              LET'S CONNECT
            </div>
          </motion.div>
        </div>

        <div className="tech-contact-hero-bottom">
          <span>TEZSAR TECHNOLOGY</span>
          <span>WE'RE READY TO LISTEN</span>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="tech-contact-information">
        <div className="tech-contact-container">
          <div className="tech-contact-info-heading">
            <div className="tech-contact-eyebrow tech-contact-dark-eyebrow">
              <span />
              CONNECT WITH US
            </div>

            <h2>
              Let's start with
              <br />
              <span>a conversation.</span>
            </h2>

            <p>
              Reach out through any of the channels below. Share your questions,
              ideas or project requirements and we'll take it from there.
            </p>
          </div>

          <div className="tech-contact-info-grid">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div className="tech-contact-info-card" key={detail.label}>
                  <div className="tech-contact-info-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <span>{detail.label}</span>

                  {detail.href ? (
                    <a href={detail.href}>{detail.value}</a>
                  ) : (
                    <strong>{detail.value}</strong>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="tech-contact-form-section" id="tech-contact-form">
        <div className="tech-contact-container tech-contact-form-grid">
          <div className="tech-contact-form-intro">
            <div className="tech-contact-eyebrow">
              <span />
              TELL US ABOUT YOUR PROJECT
            </div>

            <h2>
              Let's build
              <br />
              something <span>meaningful.</span>
            </h2>

            <p>
              Tell us a little about your idea. The more we understand your
              goals, the better we can explore the right direction together.
            </p>

            <div className="tech-contact-form-note">
              <div className="tech-contact-form-note-icon">
                <MessageCircle size={19} />
              </div>

              <div>
                <strong>Not sure where to begin?</strong>
                <span>
                  That's completely fine. Start with what you have in mind and
                  we'll take it from there.
                </span>
              </div>
            </div>

            <Link href="/services" className="tech-contact-services-link">
              Explore our services
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <motion.div
            className="tech-contact-form-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {status === "success" ? (
              <div className="tech-contact-success">
                <div className="tech-contact-success-icon">
                  <CheckCircle2 size={34} />
                </div>

                <h3>Message received.</h3>

                <p>
                  Thank you for reaching out. Your message has been submitted
                  successfully.
                </p>

                <button type="button" onClick={() => setStatus("idle")}>
                  Send another message
                  <ArrowUpRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="tech-contact-form-heading">
                  <span>PROJECT ENQUIRY</span>
                  <h3>Tell us what you need.</h3>
                  <p>Fill in the details below and we'll take it from there.</p>
                </div>

                <form className="tech-contact-form" onSubmit={handleSubmit}>
                  <div className="tech-contact-form-row">
                    <div className="tech-contact-field">
                      <label htmlFor="tech-contact-name">Your name *</label>

                      <input
                        id="tech-contact-name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="tech-contact-field">
                      <label htmlFor="tech-contact-email">
                        Email address *
                      </label>

                      <input
                        id="tech-contact-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="tech-contact-form-row">
                    <div className="tech-contact-field">
                      <label htmlFor="tech-contact-company">
                        Company / Organization
                      </label>

                      <input
                        id="tech-contact-company"
                        name="company"
                        type="text"
                        placeholder="Your company name"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="tech-contact-field">
                      <label htmlFor="tech-contact-project">
                        Service you're interested in *
                      </label>

                      <select
                        id="tech-contact-project"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          Select a service
                        </option>

                        {projectTypes.map((type) => (
                          <option value={type} key={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="tech-contact-field">
                    <label htmlFor="tech-contact-budget">
                      Estimated budget
                    </label>

                    <select
                      id="tech-contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select a budget range</option>
                      <option value="Not decided">Not decided yet</option>
                      <option value="Below ₹25,000">Below ₹25,000</option>
                      <option value="₹25,000 – ₹50,000">
                        ₹25,000 – ₹50,000
                      </option>
                      <option value="₹50,000 – ₹1,00,000">
                        ₹50,000 – ₹1,00,000
                      </option>
                      <option value="₹1,00,000 – ₹3,00,000">
                        ₹1,00,000 – ₹3,00,000
                      </option>
                      <option value="Above ₹3,00,000">Above ₹3,00,000</option>
                    </select>
                  </div>

                  <div className="tech-contact-field">
                    <label htmlFor="tech-contact-message">
                      Tell us about your project *
                    </label>

                    <textarea
                      id="tech-contact-message"
                      name="message"
                      placeholder="Describe your idea, goals or requirements..."
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {status === "error" && (
                    <p className="tech-contact-error" role="alert">
                      Something went wrong while submitting your message. Please
                      try again or email us directly at hello@tezsar.in.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="tech-contact-submit"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      "Submitting..."
                    ) : (
                      <>
                        Send your enquiry
                        <Send size={17} />
                      </>
                    )}
                  </button>

                  <p className="tech-contact-form-disclaimer">
                    By submitting this form, you agree to our{" "}
                    <Link href="/privacy-policy">Privacy Policy</Link>.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="tech-contact-closing">
        <div className="tech-contact-container">
          <div className="tech-contact-eyebrow tech-contact-dark-eyebrow">
            <span />
            YOUR NEXT STEP
          </div>

          <h2>
            Good things begin
            <br />
            with <span>one conversation.</span>
          </h2>

          <p>
            Have questions before getting started? We're happy to talk through
            your ideas and possibilities.
          </p>

          <a
            href="mailto:hello@tezsar.in"
            className="tech-contact-closing-button"
          >
            Email us directly
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
