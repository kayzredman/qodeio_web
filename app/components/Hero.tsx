export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "120px 48px 80px",
        background: "var(--hero-gradient)",
        position: "relative",
        overflow: "visible",
        transition: "background var(--transition)",
      }}
    >
      {/* Glow orbs */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--hero-glow) 0%, transparent 70%)",
          transition: "background var(--transition)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--hero-glow2) 0%, transparent 70%)",
          transition: "background var(--transition)",
          pointerEvents: "none",
        }}
      />
      {/* Grid pattern (dark mode) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: "var(--grid-opacity)" as unknown as number,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          transition: "opacity var(--transition)",
          pointerEvents: "none",
        }}
      />

      {/* Hero content */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-inner"
      >
        {/* Text side */}
        <div style={{ animation: "fadeUp 0.7s ease-out" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              fontWeight: 600,
              color: "var(--blue)",
              background: "rgba(0, 114, 206, 0.08)",
              padding: "8px 18px",
              borderRadius: 100,
              marginBottom: 28,
              letterSpacing: 0.5,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "var(--blue)",
              }}
            />
            From Code to Creation
          </div>
          <h1
            style={{
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              marginBottom: 24,
              color: "var(--text-primary)",
              transition: "color var(--transition)",
            }}
          >
            Where <span className="hero-highlight">Innovation</span>
            <br />
            Meets Execution
          </h1>
          <p
            style={{
              fontSize: 18,
              color: "var(--text-tertiary)",
              lineHeight: 1.8,
              marginBottom: 36,
              maxWidth: 480,
              transition: "color var(--transition)",
            }}
          >
            We are a forward-thinking tech studio dedicated to crafting cutting-edge
            digital solutions that drive growth, efficiency, and meaningful impact
            for startups and entrepreneurs.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#contact" className="btn btn-primary">
              Get Free Consultation <span className="btn-arrow">→</span>
            </a>
            <a href="#services" className="btn btn-outline">
              View Our Services
            </a>
          </div>
        </div>

        {/* Visual side */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            animation: "fadeUp 0.7s ease-out 0.15s both",
          }}
          className="hero-visual"
        >
          <div
            style={{
              width: "100%",
              aspectRatio: "1",
              borderRadius: 24,
              background: "var(--about-visual-bg)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
              boxShadow: "var(--shadow-lg)",
              transition: "background var(--transition), box-shadow var(--transition)",
            }}
          >
            <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -2 }}>
              <span style={{ color: "var(--gray-logo)" }}>Qode</span>
              <span style={{ color: "var(--blue)" }}>IO</span>
            </div>
            <div
              style={{
                color: "var(--text-muted)",
                fontSize: 14,
                fontWeight: 500,
                marginTop: 8,
              }}
            >
              From Code to Creation
            </div>
          </div>

          {/* Floating badges */}
          <div
            className="float-badge"
            style={{
              position: "absolute",
              top: -20,
              left: -30,
              background: "var(--float-badge-bg)",
              borderRadius: 14,
              padding: "14px 20px",
              boxShadow: "var(--float-badge-shadow)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 14,
              fontWeight: 600,
              color: "var(--float-badge-text)",
              border: "1px solid var(--border)",
              transition:
                "background var(--transition), box-shadow var(--transition), border-color var(--transition), color var(--transition)",
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                background: "rgba(16, 185, 129, 0.12)",
              }}
            >
              ✓
            </div>
            <div>
              <div>50+ Projects</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 400 }}>
                Successfully Delivered
              </div>
            </div>
          </div>

          <div
            className="float-badge"
            style={{
              position: "absolute",
              bottom: -16,
              right: -24,
              background: "var(--float-badge-bg)",
              borderRadius: 14,
              padding: "14px 20px",
              boxShadow: "var(--float-badge-shadow)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 14,
              fontWeight: 600,
              color: "var(--float-badge-text)",
              border: "1px solid var(--border)",
              transition:
                "background var(--transition), box-shadow var(--transition), border-color var(--transition), color var(--transition)",
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                background: "rgba(139, 92, 246, 0.12)",
              }}
            >
              ⚡
            </div>
            <div>
              <div>Since 2016</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 400 }}>
                Trusted by Clients
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-highlight { color: var(--blue); }
        [data-theme="dark"] .hero-highlight {
          background: linear-gradient(135deg, var(--blue), var(--blue-light), #60b4f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @media (max-width: 1024px) {
          .hero-inner { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-visual { order: -1; }
          .hero-inner h1 { font-size: 44px !important; }
        }
        @media (max-width: 768px) {
          .hero-inner h1 { font-size: 36px !important; }
          .float-badge { display: none !important; }
        }
      `}</style>
    </section>
  );
}
