"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { consultHref } from "../lib/site";
import { toggleTheme } from "../lib/theme";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

function ThemeButton() {
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch light or dark theme">
      <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onResize = () => window.innerWidth > 928 && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <>
      <header className="nav">
        <div className="container nav__inner">
          <Link href="/" className="wordmark" onClick={close}>
            <Logo title="QodeIO home" />
          </Link>

          <nav className="nav__links" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav__link"
                aria-current={pathname === l.href || (l.href === "/work" && pathname.startsWith("/work/")) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
            <ThemeButton />
            <a href={consultHref} className="btn btn--primary btn--small">
              Talk to us
            </a>
          </nav>

          <div className="nav__mobile">
            <ThemeButton />
            <button
              type="button"
              className="icon-btn"
              aria-expanded={open}
              aria-controls="menu-panel"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {open && <div className="menu-scrim" onClick={close} aria-hidden="true" />}
      <nav id="menu-panel" className="menu-panel" data-open={open} aria-label="Mobile" inert={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={close}>
            {l.label}
          </Link>
        ))}
        <a href={consultHref} className="btn btn--primary" onClick={close}>
          Talk to us
        </a>
      </nav>
    </>
  );
}
