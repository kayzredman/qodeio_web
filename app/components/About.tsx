import { contact, currentYear, founded } from "../lib/site";

export default function About({ withValues = false }: { withValues?: boolean }) {
  const years = currentYear - founded;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container stat">
        <p className="stat__figure" aria-label={`${years} years`}>
          <span aria-hidden="true">{years}</span>
          <span className="stat__unit" aria-hidden="true">
            years
          </span>
        </p>
        <div className="stat__text">
          <h2 id="about-title">Software from Accra, since {founded}.</h2>
          <p>
            Bespoke strategy and software that drive growth, efficiency and meaningful change, for founders and
            businesses across industries, from MVPs to enterprise platforms.
          </p>
          <p className="muted">{contact.address}</p>
        </div>
      </div>
      {withValues && (
        <div className="container values-wrap">
          <ul className="values">
            <li>
              <h3>Innovation</h3>
              <p>The latest proven technology, not hype.</p>
            </li>
            <li>
              <h3>Integrity</h3>
              <p>Transparent partnerships.</p>
            </li>
            <li>
              <h3>Impact</h3>
              <p>Results that matter.</p>
            </li>
            <li>
              <h3>Excellence</h3>
              <p>Quality in every detail.</p>
            </li>
          </ul>
        </div>
      )}
    </section>
  );
}
