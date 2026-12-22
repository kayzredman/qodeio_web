import type { Metadata } from "next";
import Contact from "../../components/Contact";
import PageHead from "../../components/PageHead";
import { getinUrl } from "../../lib/site";

export const metadata: Metadata = {
  title: "GetIn case study",
  description: "GetIn: event ticketing for Ghana, paid by mobile money or card, with tickets that open at the gate without data.",
};

export default function GetInCase() {
  return (
    <>
      <PageHead
        title="GetIn"
        lead="Event ticketing for Ghana: fans pay by mobile money or card, and organisers run the whole night from one place."
      />

      <section className="section" aria-label="Screens">
        <div className="container case__figs">
          <figure className="well">
            <img
              src="/work/getin/dashboard.webp"
              width={1506}
              height={720}
              alt="GetIn organiser dashboard for a sample event, showing tickets sold, check-ins and sales by ticket type"
            />
            <figcaption>The organiser dashboard, with sample event data</figcaption>
          </figure>
          <figure className="well fig--ticket">
            <img
              src="/work/getin/ticket.webp"
              width={831}
              height={1806}
              alt="A GetIn live ticket on a phone, with a QR code that changes every 15 seconds"
            />
            <figcaption>A fan&apos;s live ticket</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--flush-top" aria-label="The case">
        <div className="container">
          <div className="case__rows">
          <div className="case__row">
            <h2>For fans</h2>
            <ul>
              <li>Pay with mobile money or card.</li>
              <li>The ticket arrives by SMS and opens at the gate, even without data.</li>
              <li>The code on the ticket changes every 15 seconds, so a screenshot cannot be resold.</li>
            </ul>
          </div>
          <div className="case__row">
            <h2>For organisers</h2>
            <ul>
              <li>Sell, scan, refund and get paid, with each person on the team seeing the right screens.</li>
              <li>Ticket types, hidden tickets, and sales that never go past capacity.</li>
              <li>Payouts to mobile money or a bank account.</li>
            </ul>
          </div>
          <div className="case__row">
            <h2>What we built</h2>
            <ul>
              <li>The public site and checkout, with mobile money payments.</li>
              <li>The organiser dashboard: events, tickets, orders, attendees, gates and payouts.</li>
              <li>The gate scanner that checks tickets at the door.</li>
            </ul>
          </div>
          <div className="case__row">
            <h2>See it live</h2>
            <p>
              <a className="link" href={getinUrl} rel="noopener">
                getin.qodeio.com
              </a>
            </p>
          </div>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
