import Link from "next/link";
import { contact, currentYear, founded } from "../lib/site";
import Logo from "./Logo";

const links = [
  { href: "/work/getin", label: "GetIn case study" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__colophon">
            <Link href="/" className="wordmark">
              <Logo title="QodeIO home" />
            </Link>
            <p>
              QodeIO is a software studio at {contact.address}, building web, mobile and custom software since{" "}
              {founded}. Write to{" "}
              <a className="link" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>{" "}
              or call{" "}
              <a className="link" href={contact.phoneHref}>
                {contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <ul className="footer__links">
            {links.map((l) => (
              <li key={l.href}>
                <Link className="link" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer__legal">
          &copy; {founded}&ndash;{currentYear} QodeIO. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
