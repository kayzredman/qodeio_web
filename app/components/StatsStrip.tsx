const stats = [
  { num: "9", suffix: "+", label: "Years Experience" },
  { num: "50", suffix: "+", label: "Projects Delivered" },
  { num: "100", suffix: "%", label: "Client Satisfaction" },
  { num: "24", suffix: "/7", label: "Support Available" },
];

export default function StatsStrip() {
  return (
    <div
      style={{
        background: "var(--strip-bg)",
        padding: "32px 48px",
        display: "flex",
        justifyContent: "center",
        gap: 80,
        flexWrap: "wrap",
        transition: "background var(--transition)",
      }}
      className="stats-strip"
    >
      {stats.map((s) => (
        <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "var(--strip-text)",
              transition: "color var(--transition)",
            }}
          >
            {s.num}
            <span style={{ color: "var(--blue)" }}>{s.suffix}</span>
          </div>
          <div
            style={{
              fontSize: 14,
              color: "var(--strip-label)",
              transition: "color var(--transition)",
            }}
          >
            {s.label}
          </div>
        </div>
      ))}

      <style>{`
        @media (max-width: 768px) {
          .stats-strip { gap: 32px !important; padding: 24px !important; }
        }
      `}</style>
    </div>
  );
}
