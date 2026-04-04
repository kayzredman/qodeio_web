const steps = [
  { num: "01", icon: "🔍", title: "Discovery", desc: "Deep-dive into your goals, users, and market to define a clear product vision and roadmap." },
  { num: "02", icon: "🎨", title: "Design", desc: "Wireframes, prototypes, and polished UI validated with real user feedback before development." },
  { num: "03", icon: "💻", title: "Develop", desc: "Agile sprints with weekly demos. Clean, tested code delivered incrementally for fast progress." },
  { num: "04", icon: "🚀", title: "Launch & Scale", desc: "Deploy with CI/CD, monitoring, and ongoing support to iterate and grow with confidence." },
];

export default function Process() {
  return (
    <section
      id="process"
      style={{
        background: "var(--bg-primary)",
        transition: "background var(--transition)",
      }}
    >
      <div className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-label">
              <span className="line" /> How We Work
            </div>
            <div className="section-title">From Idea to Launch</div>
            <div className="section-subtitle">
              A transparent, collaborative process designed to deliver quality solutions on time and on budget.
            </div>
          </div>
          <div className="process-grid">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="proc-step"
                style={{
                  padding: "40px 28px",
                  textAlign: "center",
                  borderRight: i < steps.length - 1 ? "1px solid var(--proc-border)" : "none",
                  transition: "border-color var(--transition)",
                }}
              >
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    color: "var(--proc-num-color)",
                    marginBottom: 20,
                    lineHeight: 1,
                    transition: "color var(--transition)",
                  }}
                >
                  {step.num}
                </div>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    margin: "0 auto 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    background: "var(--proc-icon-bg)",
                    transition: "background var(--transition)",
                  }}
                >
                  {step.icon}
                </div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    marginBottom: 10,
                    color: "var(--text-primary)",
                    transition: "color var(--transition)",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--text-tertiary)",
                    lineHeight: 1.6,
                    transition: "color var(--transition)",
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        @media (max-width: 1024px) {
          .process-grid { grid-template-columns: repeat(2, 1fr); }
          .proc-step { border-right: none !important; border-bottom: 1px solid var(--proc-border); }
        }
        @media (max-width: 768px) {
          .process-grid { grid-template-columns: 1fr; }
          .proc-step { border-right: none !important; border-bottom: 1px solid var(--proc-border); }
        }
      `}</style>
    </section>
  );
}
