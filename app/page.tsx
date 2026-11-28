export default function Home() {
  return (
    <main>
      <section className="section section-dark">
        <div className="container">
          <p style={{ color: "var(--gold)" }}>TEZSAR TECHNOLOGY</p>

          <h1 style={{ fontSize: "clamp(48px, 8vw, 110px)", marginTop: 30 }}>
            Building digital
            <br />
            possibilities<span style={{ color: "var(--gold)" }}>.</span>
          </h1>

          <p
            style={{ maxWidth: 600, marginTop: 30, color: "var(--text-muted)" }}
          >
            We engineer digital experiences, intelligent systems and software
            solutions that move businesses forward.
          </p>

          <div
            style={{
              display: "flex",
              gap: 15,
              marginTop: 40,
              flexWrap: "wrap",
            }}
          >
            <a href="/contact" className="btn-primary">
              Start a Project ↗
            </a>

            <a href="/services" className="btn-outline">
              Explore Services
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
