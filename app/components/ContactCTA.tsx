export default function ContactCTA() {
  return (
    <section
      id="contact"
      style={{
        background: "var(--contact-bg)",
        padding: "100px 48px",
        textAlign: "center",
        transition: "background var(--transition)",
      }}
      className="contact-section"
    >
      <div
        className="contact-box"
        style={{
          maxWidth: 680,
          margin: "0 auto",
          background: "var(--contact-card-bg)",
          border: "1px solid var(--contact-card-border)",
          borderRadius: 24,
          padding: "64px 48px",
          boxShadow: "var(--contact-card-shadow)",
          transition: "background var(--transition), border-color var(--transition), box-shadow var(--transition)",
        }}
      >
        <div className="section-label" style={{ justifyContent: "center" }}>
          <span className="line" /> Get Started
        </div>
        <h2
          style={{
            fontSize: 36,
            fontWeight: 800,
            marginBottom: 12,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            transition: "color var(--transition)",
          }}
        >
          Ready to Build
          <br />
          Something <span style={{ color: "var(--blue)" }}>Great</span>?
        </h2>
        <p
          style={{
            color: "var(--text-tertiary)",
            fontSize: 17,
            marginBottom: 32,
            transition: "color var(--transition)",
          }}
        >
          Book a free consultation and see what we can create together.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="mailto:hello@qode.io" className="btn btn-primary">
            Start a Conversation <span className="btn-arrow">→</span>
          </a>
          <a href="#" className="btn btn-outline">
            View Case Studies
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .contact-section { padding: 72px 24px !important; }
          .contact-box { padding: 40px 24px !important; }
        }
      `}</style>
    </section>
  );
}
