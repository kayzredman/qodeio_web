import Link from "next/link";
import { consultHref } from "../lib/site";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__text settle">
          <h1 id="hero-title">From code to creation.</h1>
          <p className="lead">An Accra software studio building web, mobile and custom software since 2016.</p>
          <div className="actions">
            <a href={consultHref} className="btn btn--primary">
              Book a free consultation
            </a>
            <Link href="/work/getin" className="btn btn--secondary">
              See GetIn
            </Link>
          </div>
        </div>
        <figure className="panel hero__panel">
          <figcaption className="panel__bar">
            <span>GetIn, organiser dashboard</span>
            <span>Built by QodeIO</span>
          </figcaption>
          <img
            src="/work/getin/dashboard.webp"
            width={1506}
            height={720}
            alt="GetIn organiser dashboard for a sample event, showing tickets sold, check-ins and sales by ticket type"
            fetchPriority="high"
          />
          <dl className="panel__meta">
            <div>
              <dt>Payments</dt>
              <dd>MoMo and card</dd>
            </div>
            <div>
              <dt>At the gate</dt>
              <dd>Works offline</dd>
            </div>
            <div>
              <dt>Payouts</dt>
              <dd>MoMo or bank</dd>
            </div>
          </dl>
        </figure>
      </div>
    </section>
  );
}
