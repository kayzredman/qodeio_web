const services = [
  { icon: "🌐", iconClass: "web", title: "Web Solutions", desc: "Dynamic and scalable web platforms that engage your audience and achieve your business objectives.", link: "Explore Web Solutions" },
  { icon: "📱", iconClass: "mobile", title: "Mobile Development", desc: "Custom mobile applications designed for performance, usability, and seamless cross-platform integration.", link: "Explore Mobile Solutions" },
  { icon: "⚙️", iconClass: "software", title: "Custom Software", desc: "Tailored software solutions that automate your workflows and unlock operational efficiency at scale.", link: "Explore Custom Software" },
  { icon: "☁️", iconClass: "cloud", title: "Cloud Solutions", desc: "Scalable cloud infrastructure and migration services that grow seamlessly with your business.", link: "Explore Cloud Solutions" },
  { icon: "🔒", iconClass: "security", title: "Data & InfoSec", desc: "Protect your digital assets with enterprise-grade security and turn data into actionable intelligence.", link: "Explore Data & InfoSec" },
  { icon: "🚀", iconClass: "transform", title: "Digital Transformation", desc: "Navigate digital complexities with expert guidance and unlock new opportunities for growth.", link: "Explore Transformation" },
];

const iconBgMap: Record<string, string> = {
  web: "var(--svc-web)",
  mobile: "var(--svc-mobile)",
  software: "var(--svc-software)",
  cloud: "var(--svc-cloud)",
  security: "var(--svc-security)",
  transform: "var(--svc-transform)",
};

export default function Services() {
  return (
    <section
      id="services"
      style={{
        background: "var(--bg-secondary)",
        transition: "background var(--transition)",
      }}
    >
      <div className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-label">
              <span className="line" /> Our Expertise
            </div>
            <div className="section-title">Comprehensive Digital Solutions</div>
            <div className="section-subtitle">
              We offer a complete range of services tailored to meet the diverse needs of startups and growing businesses.
            </div>
          </div>
          <div className="services-grid">
            {services.map((svc) => (
              <div key={svc.title} className="svc-card">
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    marginBottom: 24,
                    background: iconBgMap[svc.iconClass],
                    transition: "background var(--transition)",
                  }}
                >
                  {svc.icon}
                </div>
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    marginBottom: 12,
                    color: "var(--text-primary)",
                    transition: "color var(--transition)",
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: "var(--text-tertiary)",
                    lineHeight: 1.7,
                    marginBottom: 24,
                    transition: "color var(--transition)",
                  }}
                >
                  {svc.desc}
                </p>
                <a
                  href="#"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--blue)",
                    textDecoration: "none",
                    transition: "gap 0.2s",
                  }}
                >
                  {svc.link} <span className="btn-arrow">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .svc-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 40px 32px;
          box-shadow: var(--shadow-sm);
          position: relative;
          overflow: hidden;
          transition: all 0.3s, background var(--transition), border-color var(--transition), box-shadow var(--transition);
        }
        .svc-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: var(--border-hover);
        }
        .svc-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--blue), var(--blue-light));
          opacity: 0;
          transition: opacity 0.3s;
        }
        .svc-card:hover::before { opacity: 1; }
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
