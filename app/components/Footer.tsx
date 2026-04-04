"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--footer-bg)",
        padding: "64px 48px 32px",
        transition: "background var(--transition)",
      }}
    >
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              fontSize: 26,
              fontWeight: 800,
              textDecoration: "none",
              letterSpacing: -0.5,
              marginBottom: 16,
            }}
          >
            <span style={{ color: "var(--footer-logo-gray)" }}>Qode</span>
            <span style={{ color: "var(--blue)" }}>IO</span>
          </Link>
          <p
            style={{
              fontSize: 14,
              color: "var(--footer-text)",
              maxWidth: 260,
              lineHeight: 1.7,
            }}
          >
            From Code to Creation. Crafting bespoke strategies and cutting-edge technologies for business growth since 2016.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 style={headingStyle}>Services</h4>
          {["Web Solutions", "Mobile Development", "Custom Software", "Cloud Solutions", "Digital Transformation"].map(
            (item) => (
              <a key={item} href="#" style={linkStyle}>
                {item}
              </a>
            )
          )}
        </div>

        {/* Company */}
        <div>
          <h4 style={headingStyle}>Company</h4>
          {["About Us", "Case Studies", "Insights", "Contact"].map((item) => (
            <a key={item} href="#" style={linkStyle}>
              {item}
            </a>
          ))}
        </div>

        {/* Newsletter */}
        <div>
          <h4 style={headingStyle}>Stay Updated</h4>
          <p style={{ fontSize: 14, color: "var(--footer-text)", marginBottom: 12 }}>
            Get the latest insights and updates.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: "flex", gap: 8, marginTop: 12 }}
          >
            <input
              type="email"
              placeholder="Your email"
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid var(--footer-input-border)",
                background: "var(--footer-input-bg)",
                color: "#fff",
                fontSize: 14,
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "10px 18px",
                borderRadius: 8,
                background: "var(--blue)",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p style={{ fontSize: 13, color: "#475569" }}>
          &copy; 2016&ndash;2026 Powered by{" "}
          <span
            style={{
              color: "var(--blue)",
              textShadow: "0 0 8px rgba(0, 114, 206, 0.5), 0 0 20px rgba(0, 114, 206, 0.25)",
              fontWeight: 600,
            }}
          >
            QodeIO
          </span>
          . All rights reserved.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { label: "Facebook", text: "f" },
            { label: "X", text: "𝕏" },
            { label: "LinkedIn", text: "in" },
            { label: "Instagram", text: "ig" },
          ].map((s) => (
            <a
              key={s.label}
              href="#"
              aria-label={s.label}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                background: "var(--footer-input-bg)",
                border: "1px solid var(--footer-border)",
                color: "var(--footer-link)",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
            >
              {s.text}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .footer-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.2fr;
          gap: 48px;
        }
        .footer-bottom {
          max-width: 1200px;
          margin: 48px auto 0;
          padding-top: 24px;
          border-top: 1px solid var(--footer-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr; gap: 32px; }
          .footer-bottom { flex-direction: column; gap: 16px; text-align: center; }
          footer { padding: 48px 24px 24px !important; }
        }
      `}</style>
    </footer>
  );
}

const headingStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: 1.5,
  textTransform: "uppercase",
  color: "var(--footer-heading)",
  marginBottom: 20,
};

const linkStyle: React.CSSProperties = {
  display: "block",
  color: "var(--footer-link)",
  textDecoration: "none",
  fontSize: 14,
  padding: "5px 0",
  transition: "color 0.2s",
};
