import Link from "next/link";
import { getinUrl } from "../lib/site";

export default function WorkFeature() {
  return (
    <section id="work" className="section section--band" aria-labelledby="work-title">
      <div className="container work">
        <figure className="well work__ticket">
          <img
            src="/work/getin/ticket.webp"
            width={831}
            height={1806}
            alt="A GetIn live ticket on a phone, with a QR code that changes every 15 seconds"
            loading="lazy"
          />
          <figcaption>A fan&apos;s live ticket, sample event</figcaption>
        </figure>
        <div className="work__copy">
          <h2 id="work-title">GetIn: tickets paid by mobile money.</h2>
          <p className="lead">
            Event ticketing we built for Ghana. Fans pay by MoMo or card, and their ticket opens at the gate without
            data.
          </p>
          <dl className="rows">
            <div>
              <dt>For</dt>
              <dd>Event organisers and their fans</dd>
            </div>
            <div>
              <dt>At the gate</dt>
              <dd>A code that changes every 15 seconds and works offline</dd>
            </div>
            <div>
              <dt>Organisers</dt>
              <dd>Sell, scan, refund and get paid from one dashboard</dd>
            </div>
          </dl>
          <div className="actions">
            <Link href="/work/getin" className="btn btn--primary">
              Read the case study
            </Link>
            <a href={getinUrl} className="btn btn--secondary" rel="noopener">
              Visit getin.qodeio.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
