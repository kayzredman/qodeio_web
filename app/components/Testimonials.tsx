const testimonials = [
  {
    quote: "QodeIO transformed our digital presence completely. Their innovative approach and commitment to excellence exceeded our expectations and positioned us for future growth.",
    name: "Sarah K.",
    role: "CEO, TechStart Inc.",
    initial: "S",
  },
  {
    quote: "Working with QodeIO was a game-changer. Their expertise in digital transformation helped us streamline operations and improve efficiency by 40%. Highly recommended!",
    name: "Michael C.",
    role: "CTO, Global Ventures",
    initial: "M",
  },
  {
    quote: "The team\u2019s innovative approach and attention to detail is remarkable. They guided us through a complex build with professionalism. The results speak for themselves.",
    name: "David T.",
    role: "Founder, Innovation Labs",
    initial: "D",
  },
];

export default function Testimonials() {
  return (
    <section
      style={{
        background: "var(--bg-primary)",
        transition: "background var(--transition)",
      }}
    >
      <div className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-label">
              <span className="line" /> Client Stories
            </div>
            <div className="section-title">What Our Clients Say</div>
            <div className="section-subtitle">
              Hear from the founders and teams who trusted QodeIO to bring their vision to life.
            </div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <div key={t.name} className="t-card">
                <div style={{ color: "#f59e0b", fontSize: 14, letterSpacing: 2, marginBottom: 16 }}>
                  ★★★★★
                </div>
                <div
                  style={{
                    fontSize: 15,
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    marginBottom: 24,
                    fontStyle: "italic",
                    transition: "color var(--transition)",
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "var(--proc-icon-bg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      fontWeight: 700,
                      color: "var(--blue)",
                      transition: "background var(--transition)",
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        transition: "color var(--transition)",
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--text-muted)",
                        transition: "color var(--transition)",
                      }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .t-card {
          background: var(--testi-bg);
          border: 1px solid var(--testi-border);
          border-radius: var(--radius);
          padding: 36px 28px;
          transition: all 0.3s, background var(--transition), border-color var(--transition);
        }
        .t-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }
        @media (max-width: 1024px) {
          .testimonial-grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
