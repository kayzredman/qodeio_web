import Link from "next/link";

export const services = [
  {
    title: "Web solutions",
    short: "Web platforms that scale with your audience.",
    long: "Dynamic and scalable web platforms that engage your audience and achieve your business objectives.",
  },
  {
    title: "Mobile development",
    short: "Apps built for performance on iOS and Android.",
    long: "Custom mobile applications designed for performance, usability and seamless cross-platform integration.",
  },
  {
    title: "Custom software",
    short: "Software that automates the way you work.",
    long: "Tailored software solutions that automate your workflows and unlock operational efficiency at scale.",
  },
  {
    title: "Cloud solutions",
    short: "Infrastructure and migrations that grow with you.",
    long: "Scalable cloud infrastructure and migration services that grow with your business.",
  },
  {
    title: "Data & InfoSec",
    short: "Security for your systems, and data you can act on.",
    long: "Protect your digital assets with enterprise-grade security, and turn your data into actionable intelligence.",
  },
  {
    title: "Digital transformation",
    short: "Guidance through the move to digital.",
    long: "Navigate digital complexity with expert guidance, and open new opportunities for growth.",
  },
];

export default function Services({ detailed = false }: { detailed?: boolean }) {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="section__head">
          <h2 id="services-title">What we build.</h2>
          <p className="lead">For startups and growing businesses, from the first version to the platform at scale.</p>
        </div>
        <table className="schedule" aria-label="Services">
          <tbody>
            {services.map((s, i) => (
              <tr key={s.title}>
                <td className="num">{String(i + 1).padStart(2, "0")}</td>
                <td className="schedule__name">
                  <h3>{s.title}</h3>
                </td>
                <td>
                  <p>{detailed ? s.long : s.short}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!detailed && (
          <p className="services__foot">
            <Link href="/services" className="link">
              More on our services
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
