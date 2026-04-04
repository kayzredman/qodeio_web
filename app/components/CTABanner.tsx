export default function CTABanner() {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #162544 50%, #0f172a 100%)",
        padding: "100px 48px",
        position: "relative",
        overflow: "hidden",
      }}
      className="cta-banner"
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: "50%",
          background: "radial-gradient(ellipse at 80% 50%, rgba(0, 114, 206, 0.15) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
      <div className="cta-inner">
        <div>
          <div
            className="section-label"
            style={{ color: "var(--blue-light)" }}
          >
            <span className="line" style={{ background: "var(--blue-light)" }} /> Ready to Build?
          </div>
          <h2
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: "#f1f5f9",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: 20,
            }}
          >
            Ready to Transform
            <br />
            Your Business?
          </h2>
          <p style={{ fontSize: 17, color: "#94a3b8", lineHeight: 1.7, marginBottom: 32 }}>
            Let&apos;s co-create solutions that are innovative, sustainable, and impactful. Build the future together with QodeIO.
          </p>
          <a href="#contact" className="btn btn-primary">
            Start Your Project Today <span className="btn-arrow">→</span>
          </a>
        </div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div
            style={{
              width: "100%",
              aspectRatio: "4/3",
              borderRadius: 20,
              background: "linear-gradient(145deg, #1a2b45, #1e3355)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ color: "#94a3b8", fontSize: 15, textAlign: "center", padding: 20 }}>
              <span style={{ fontSize: 48, display: "block", marginBottom: 8 }}>🚀</span>
              Your next big idea
              <br />
              starts here
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .cta-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        @media (max-width: 1024px) {
          .cta-inner { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .cta-banner { padding: 72px 24px !important; }
          .cta-inner h2 { font-size: 30px !important; }
          .cta-inner { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
