const steps = [
  { title: "Discovery", desc: "Your goals, users and market, turned into a clear product vision and roadmap." },
  { title: "Design", desc: "Wireframes, prototypes and polished UI, tested with real users before we build." },
  { title: "Develop", desc: "Agile sprints with weekly demos; clean, tested code delivered in increments." },
  { title: "Launch & scale", desc: "Deployed with CI/CD and monitoring, then supported as you grow." },
];

export default function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <div className="section__head">
          <h2 id="process-title">From idea to launch.</h2>
          <p className="lead">A transparent, collaborative process, built to deliver on time and on budget.</p>
        </div>
        <ol className="stages">
          {steps.map((s, i) => (
            <li key={s.title} className="stage">
              <span className="stage__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
