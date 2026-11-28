import type { Metadata } from "next";
import "../legal.css";
export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms and conditions governing access to and use of the TezSar Technology website and services.",
};

export default function TermsPage() {
  return (
    <main className="tech-legal-page">
      <section className="tech-legal-hero">
        <div className="tech-legal-container">
          <span className="tech-legal-eyebrow">LEGAL / TERMS</span>
          <h1>
            Terms & <span>Conditions.</span>
          </h1>
          <p>
            These terms outline the conditions that apply when you access or use
            the TezSar Technology website.
          </p>
          <span className="tech-legal-updated">
            Last updated: November 28, 2026
          </span>
        </div>
      </section>

      <section className="tech-legal-content">
        <div className="tech-legal-container">
          <aside className="tech-legal-sidebar">
            <span>ON THIS PAGE</span>
            <a href="#acceptance">Acceptance of Terms</a>
            <a href="#website-use">Website Use</a>
            <a href="#services">Our Services</a>
            <a href="#enquiries">Enquiries & Proposals</a>
            <a href="#intellectual-property">Intellectual Property</a>
            <a href="#third-party">Third-Party Links</a>
            <a href="#disclaimers">Disclaimers</a>
            <a href="#liability">Limitation of Liability</a>
            <a href="#changes">Changes to Terms</a>
            <a href="#contact">Contact</a>
          </aside>

          <article className="tech-legal-article">
            <p className="tech-legal-intro">
              Welcome to TezSar Technology. These Terms & Conditions ("Terms")
              govern your access to and use of our website and the information
              made available through it.
            </p>

            <section id="acceptance">
              <h2>01. Acceptance of Terms</h2>
              <p>
                By accessing or using this website, you acknowledge that you
                have read and understood these Terms and agree to comply with
                them.
              </p>
              <p>
                If you do not agree with these Terms, please discontinue use of
                the website.
              </p>
            </section>

            <section id="website-use">
              <h2>02. Website Use</h2>
              <p>
                You agree to use this website only for lawful purposes and in a
                manner that does not interfere with its operation or the rights
                of others.
              </p>
              <p>You must not:</p>
              <ul>
                <li>Use the website for unlawful or fraudulent activities.</li>
                <li>Attempt unauthorized access to systems or information.</li>
                <li>Introduce malicious code or harmful content.</li>
                <li>Disrupt website availability or functionality.</li>
                <li>Misrepresent your identity or affiliation.</li>
                <li>Copy or misuse website content without authorization.</li>
              </ul>
            </section>

            <section id="services">
              <h2>03. Our Services</h2>
              <p>
                TezSar Technology provides information about technology,
                software development, digital design and related professional
                services through this website.
              </p>
              <p>
                Website content is provided for general informational purposes.
                The actual scope, deliverables, timelines, pricing and
                responsibilities for any professional engagement will be defined
                separately in an agreed proposal, statement of work or contract.
              </p>
              <p>
                Publishing information about a service does not guarantee its
                availability, acceptance or delivery in every circumstance.
              </p>
            </section>

            <section id="enquiries">
              <h2>04. Enquiries and Proposals</h2>
              <p>
                Submitting an enquiry or project request through this website
                does not automatically create a client relationship, contractual
                commitment or obligation to provide services.
              </p>
              <p>
                Any engagement will be subject to mutually agreed terms,
                including scope, pricing, payment conditions, timelines and
                applicable responsibilities.
              </p>
              <p>
                You are responsible for ensuring that the information you submit
                is accurate and that you have permission to share any materials
                included in your enquiry.
              </p>
            </section>

            <section id="intellectual-property">
              <h2>05. Intellectual Property</h2>
              <p>
                Unless otherwise stated, the website's text, branding, visual
                design, graphics, layout and other original materials are owned
                by or licensed to TezSar Technology.
              </p>
              <p>
                You may view and access website content for personal and
                legitimate informational purposes. You must not reproduce,
                distribute, modify, publish or commercially exploit protected
                materials without prior written permission, except where
                permitted by applicable law.
              </p>
              <p>
                Ownership and usage rights relating to materials created during
                a client engagement will be governed by the applicable
                agreement.
              </p>
            </section>

            <section id="third-party">
              <h2>06. Third-Party Links and Services</h2>
              <p>
                This website may contain links to external websites, platforms
                or services for convenience and reference.
              </p>
              <p>
                We do not control and are not responsible for the availability,
                content, security or practices of third-party websites.
                Accessing them is at your own discretion and subject to their
                terms and policies.
              </p>
            </section>

            <section id="disclaimers">
              <h2>07. Disclaimers</h2>
              <p>
                We make reasonable efforts to keep website information accurate
                and current. However, we do not guarantee that all information
                will always be complete, accurate, uninterrupted or error-free.
              </p>
              <p>
                The website and its content are provided on an "as available"
                basis, to the extent permitted by applicable law.
              </p>
              <p>
                Nothing on this website should be treated as a binding service
                offer or professional guarantee unless expressly agreed in
                writing.
              </p>
            </section>

            <section id="liability">
              <h2>08. Limitation of Liability</h2>
              <p>
                To the extent permitted by applicable law, TezSar Technology
                shall not be liable for indirect, incidental, special or
                consequential losses arising from or related to the use of this
                website.
              </p>
              <p>
                Nothing in these Terms excludes or limits liability where such
                exclusion or limitation is not permitted under applicable law.
              </p>
            </section>

            <section id="changes">
              <h2>09. Changes to These Terms</h2>
              <p>
                We may revise these Terms periodically to reflect changes in our
                website, services or applicable requirements.
              </p>
              <p>
                Updated Terms will be published on this page with a revised
                update date. Continued use of the website following publication
                of changes constitutes acceptance of the revised Terms, to the
                extent permitted by law.
              </p>
            </section>

            <section id="contact">
              <h2>10. Contact</h2>
              <p>If you have questions about these Terms, please contact:</p>

              <div className="tech-legal-contact">
                <strong>TezSar Technology</strong>
                <a href="mailto:hello@tezsar.in">hello@tezsar.in</a>
                <span>Andhra Pradesh, India</span>
              </div>
            </section>

            <div className="tech-legal-disclaimer">
              These Terms are a general website-use document. They should be
              reviewed against your actual business operations, client contracts
              and applicable legal requirements before publication.
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
