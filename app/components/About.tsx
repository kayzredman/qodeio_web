const values = [
  { icon: "💡", title: "Innovation", desc: "Latest proven tech, not hype" },
  { icon: "🤝", title: "Integrity", desc: "Transparent partnerships" },
  { icon: "🎯", title: "Impact", desc: "Results that matter" },
  { icon: "⭐", title: "Excellence", desc: "Quality in every detail" },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        background: "var(--bg-secondary)",
        transition: "background var(--transition)",
      }}
    >
      <div className="section">
        <div className="container">
          <div className="about-layout">
            {/* Visual side */}
            <div>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  borderRadius: 24,
                  background: "var(--about-visual-bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "var(--about-visual-shadow)",
                  position: "relative",
                  transition: "background var(--transition), box-shadow var(--transition)",
                }}
              >
                <div style={{ textAlign: "center", padding: 40 }}>
                  <div style={{ fontSize: 72, fontWeight: 900, letterSpacing: -3 }}>
                    <span style={{ color: "var(--gray-logo)" }}>Qode</span>
                    <span style={{ color: "var(--blue)" }}>IO</span>
                  </div>
                  <div style={{ color: "var(--text-muted)", fontSize: 16, marginTop: 12 }}>
                    Pioneering the Future
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: -16,
                    left: -16,
                    background: "var(--blue)",
                    color: "#fff",
                    padding: "16px 24px",
                    borderRadius: 14,
                    fontWeight: 800,
                    fontSize: 14,
                    boxShadow: "0 8px 24px rgba(0, 114, 206, 0.3)",
                  }}
                >
                  <span style={{ fontSize: 28, display: "block", lineHeight: 1 }}>2016</span>
                  Founded
                </div>
              </div>
            </div>

            {/* Text side */}
            <div>
              <div className="section-label">
                <span className="line" /> About QodeIO
              </div>
              <h2
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  marginBottom: 24,
                  letterSpacing: "-0.02em",
                  color: "var(--text-primary)",
                  transition: "color var(--transition)",
                }}
                className="about-title"
              >
                Pioneering the Future,
                <br />
                One Solution at a Time
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: "var(--text-tertiary)",
                  lineHeight: 1.8,
                  marginBottom: 16,
                  transition: "color var(--transition)",
                }}
              >
                At QodeIO, we believe in the power of innovation to transform businesses and communities.
                Since 2016, we&apos;ve been crafting bespoke strategies and cutting-edge technologies that
                drive growth, efficiency, and meaningful change.
              </p>
              <p
                style={{
                  fontSize: 16,
                  color: "var(--text-tertiary)",
                  lineHeight: 1.8,
                  marginBottom: 16,
                  transition: "color var(--transition)",
                }}
              >
                From MVPs to enterprise platforms, we&apos;ve helped founders across industries
                turn bold concepts into products that users love and investors fund.
              </p>
              <div className="values-row">
                {values.map((v) => (
                  <div key={v.title} className="value-item">
                    <div style={{ fontSize: 24, lineHeight: 1 }}>{v.icon}</div>
                    <div>
                      <h4
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          marginBottom: 2,
                          color: "var(--text-primary)",
                          transition: "color var(--transition)",
                        }}
                      >
                        {v.title}
                      </h4>
                      <p
                        style={{
                          fontSize: 13,
                          color: "var(--text-muted)",
                          margin: 0,
                          transition: "color var(--transition)",
                        }}
                      >
                        {v.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .about-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .values-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 32px;
        }
        .value-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 16px;
          background: var(--value-bg);
          border-radius: 12px;
          border: 1px solid var(--value-border);
          box-shadow: var(--shadow-sm);
          transition: background var(--transition), border-color var(--transition), box-shadow var(--transition);
        }
        .value-item:hover { border-color: var(--border-hover); }
        @media (max-width: 1024px) {
          .about-layout { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 768px) {
          .values-row { grid-template-columns: 1fr; }
          .about-title { font-size: 30px !important; }
        }
      `}</style>
    </section>
  );
}
