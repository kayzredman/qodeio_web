import { consultHref, contact } from "../lib/site";

export default function Contact() {
  return (
    <section id="contact" className="section section--band" aria-labelledby="contact-title">
      <div className="container contact">
        <div>
          <h2 id="contact-title">Start a conversation.</h2>
          <p className="lead">Tell us what you want to build. The first consultation is free.</p>
          <a href={consultHref} className="btn btn--primary">
            Book a free consultation
          </a>
        </div>
        <dl className="contact__rows">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            </dd>
          </div>
          <div>
            <dt>Studio</dt>
            <dd>{contact.address}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
