import type { Metadata } from "next";
import "../legal.css";
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how TezSar Technology collects, uses, protects and manages your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="tech-legal-page">
      <section className="tech-legal-hero">
        <div className="tech-legal-container">
          <span className="tech-legal-eyebrow">LEGAL / PRIVACY</span>
          <h1>
            Privacy <span>Policy.</span>
          </h1>
          <p>
            Your privacy matters. This policy explains how information is
            handled when you interact with TezSar Technology.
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
            <a href="#information">Information We Collect</a>
            <a href="#usage">How We Use Information</a>
            <a href="#sharing">Information Sharing</a>
            <a href="#security">Data Security</a>
            <a href="#retention">Data Retention</a>
            <a href="#rights">Your Rights</a>
            <a href="#third-party">Third-Party Services</a>
            <a href="#changes">Policy Changes</a>
            <a href="#contact">Contact Us</a>
          </aside>

          <article className="tech-legal-article">
            <p className="tech-legal-intro">
              This Privacy Policy describes how TezSar Technology ("we", "our"
              or "us") collects, uses, stores and protects information when you
              visit our website, contact us or use our services.
            </p>

            <section id="information">
              <h2>01. Information We Collect</h2>
              <p>
                We may collect information that you voluntarily provide when
                interacting with our website or contacting us. This may include:
              </p>
              <ul>
                <li>Your name and email address.</li>
                <li>Company or organization details.</li>
                <li>Project requirements and enquiry information.</li>
                <li>Any other information you choose to share with us.</li>
              </ul>
              <p>
                We may also collect limited technical information, such as
                browser type, device information, pages visited and general
                website usage data, where applicable.
              </p>
            </section>

            <section id="usage">
              <h2>02. How We Use Information</h2>
              <p>Information may be used to:</p>
              <ul>
                <li>Respond to enquiries and project requests.</li>
                <li>Understand your requirements and discuss services.</li>
                <li>Provide, maintain and improve our website and services.</li>
                <li>Communicate important service-related information.</li>
                <li>
                  Protect our website against misuse and unauthorized activity.
                </li>
                <li>Meet applicable legal and regulatory obligations.</li>
              </ul>
              <p>
                We do not intend to use personal information for purposes
                unrelated to the reason it was collected without an appropriate
                legal basis or your consent where required.
              </p>
            </section>

            <section id="sharing">
              <h2>03. Information Sharing</h2>
              <p>
                We do not sell your personal information. We may share
                information only where reasonably necessary, including:
              </p>
              <ul>
                <li>
                  With service providers who support website hosting,
                  communication or operational activities.
                </li>
                <li>
                  When required by applicable law, regulation or a valid legal
                  request.
                </li>
                <li>
                  When necessary to protect our rights, services, users or
                  security.
                </li>
              </ul>
              <p>
                Where third parties process information on our behalf, we expect
                appropriate safeguards to be maintained.
              </p>
            </section>

            <section id="security">
              <h2>04. Data Security</h2>
              <p>
                We take reasonable technical and organizational measures
                intended to protect information against unauthorized access,
                alteration, disclosure or destruction.
              </p>
              <p>
                However, no method of electronic transmission or storage can be
                guaranteed to be completely secure. We cannot promise absolute
                security.
              </p>
            </section>

            <section id="retention">
              <h2>05. Data Retention</h2>
              <p>
                We retain information only for as long as reasonably necessary
                for the purposes described in this policy, including responding
                to enquiries, maintaining business records, resolving disputes
                and meeting legal obligations.
              </p>
              <p>
                Retention periods may vary depending on the nature of the
                information and the reason it was collected.
              </p>
            </section>

            <section id="rights">
              <h2>06. Your Rights</h2>
              <p>Subject to applicable law, you may have the right to:</p>
              <ul>
                <li>
                  Request access to personal information we hold about you.
                </li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion of information where applicable.</li>
                <li>Withdraw consent where processing relies on consent.</li>
                <li>
                  Raise questions or concerns about how information is used.
                </li>
              </ul>
              <p>
                To make a privacy-related request, contact us using the details
                provided below. We may need to verify your identity before
                responding.
              </p>
            </section>

            <section id="third-party">
              <h2>07. Third-Party Services and Links</h2>
              <p>
                Our website may contain links to external websites or use
                third-party services. Those services operate under their own
                privacy policies and practices.
              </p>
              <p>
                We are not responsible for the privacy practices or content of
                external websites. We encourage you to review their policies
                before sharing personal information.
              </p>
            </section>

            <section id="changes">
              <h2>08. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices, services or applicable requirements.
              </p>
              <p>
                Any updated version will be published on this page with a
                revised update date. We encourage you to review this page
                periodically.
              </p>
            </section>

            <section id="contact">
              <h2>09. Contact Us</h2>
              <p>
                If you have questions, concerns or requests relating to this
                Privacy Policy, you can contact us at:
              </p>

              <div className="tech-legal-contact">
                <strong>TezSar Technology</strong>
                <a href="mailto:hello@tezsar.in">hello@tezsar.in</a>
                <span>Andhra Pradesh, India</span>
              </div>
            </section>

            <div className="tech-legal-disclaimer">
              This policy is a general website privacy statement and should be
              reviewed against your actual data collection, processing practices
              and applicable legal requirements before publication.
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
