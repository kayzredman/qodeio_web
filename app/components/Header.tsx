"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

function updateFavicons(theme: string) {
  const variant = theme === "dark" ? "dark" : "light";
  const selectors = [
    { sel: 'link[rel="icon"][sizes="16x16"]', href: `/favicons/${variant}/favicon-16x16.png` },
    { sel: 'link[rel="icon"][sizes="32x32"]', href: `/favicons/${variant}/favicon-32x32.png` },
    { sel: 'link[rel="icon"][sizes="48x48"]', href: `/favicons/${variant}/favicon-48x48.png` },
    { sel: 'link[rel="icon"][sizes="192x192"]', href: `/favicons/${variant}/android-chrome-192x192.png` },
    { sel: 'link[rel="icon"][sizes="512x512"]', href: `/favicons/${variant}/android-chrome-512x512.png` },
    { sel: 'link[rel="apple-touch-icon"]', href: `/favicons/${variant}/apple-touch-icon.png` },
  ];
  for (const { sel, href } of selectors) {
    const el = document.querySelector(sel) as HTMLLinkElement | null;
    if (el) el.href = href;
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  html.setAttribute("data-theme", next);
  localStorage.setItem("qodeio-theme", next);
  updateFavicons(next);
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleResize = () => { if (window.innerWidth > 768) closeMenu(); };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "var(--header-bg)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--header-border)",
          padding: "0 48px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background var(--transition), border-color var(--transition)",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            fontSize: 26,
            fontWeight: 800,
            textDecoration: "none",
            letterSpacing: -0.5,
          }}
        >
          <span style={{ color: "var(--gray-logo)", transition: "color var(--transition)" }}>Qode</span>
          <span style={{ color: "var(--blue)" }}>IO</span>
        </Link>

        {/* Desktop nav */}
        <nav className="desktop-nav" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <Link href="/services" className="nav-text" style={navLinkStyle}>
            Services
          </Link>
          <Link href="/#process" className="nav-text" style={navLinkStyle}>
            How We Work
          </Link>
          <Link href="/about" className="nav-text" style={navLinkStyle}>
            About
          </Link>
          <Link href="/#contact" className="nav-text" style={navLinkStyle}>
            Contact
          </Link>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              border: "1px solid var(--border)",
              background: "var(--bg-card)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: 18,
              transition: "all 0.2s",
              color: "var(--text-tertiary)",
              marginLeft: 4,
            }}
          >
            <span className="icon-moon">🌙</span>
            <span className="icon-sun">☀️</span>
          </button>
          <Link
            href="/#contact"
            style={{
              background: "var(--blue)",
              color: "#fff",
              padding: "10px 24px",
              borderRadius: "var(--radius-sm)",
              fontWeight: 600,
              fontSize: 14.5,
              textDecoration: "none",
              transition: "all 0.2s",
              boxShadow: "var(--shadow-blue)",
            }}
          >
            Get Free Consultation
          </Link>
        </nav>

        {/* Mobile controls */}
        <div className="mobile-controls" style={{ display: "none", alignItems: "center", gap: 8 }}>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: "1px solid var(--border)",
              background: "var(--bg-card)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: 16,
              color: "var(--text-tertiary)",
            }}
          >
            <span className="icon-moon">🌙</span>
            <span className="icon-sun">☀️</span>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="hamburger-btn"
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: "1px solid var(--border)",
              background: "var(--bg-card)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexDirection: "column",
              gap: menuOpen ? 0 : 5,
              padding: 10,
              transition: "all 0.3s",
            }}
          >
            <span
              style={{
                display: "block",
                width: 18,
                height: 2,
                background: "var(--text-secondary)",
                borderRadius: 2,
                transition: "all 0.3s",
                transform: menuOpen ? "rotate(45deg) translate(1px, 1px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: 18,
                height: 2,
                background: "var(--text-secondary)",
                borderRadius: 2,
                transition: "all 0.3s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: 18,
                height: 2,
                background: "var(--text-secondary)",
                borderRadius: 2,
                transition: "all 0.3s",
                transform: menuOpen ? "rotate(-45deg) translate(1px, -1px)" : "none",
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={closeMenu}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 98,
            background: "rgba(0,0,0,0.3)",
            backdropFilter: "blur(4px)",
          }}
        />
      )}

      {/* Mobile slide-down menu */}
      <nav
        className="mobile-menu"
        style={{
          position: "fixed",
          top: 72,
          left: 0,
          right: 0,
          zIndex: 99,
          background: "var(--header-bg)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--header-border)",
          padding: menuOpen ? "16px 24px 24px" : "0 24px",
          maxHeight: menuOpen ? 400 : 0,
          overflow: "hidden",
          transition: "max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), padding 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          display: "none",
        }}
      >
        <Link href="/services" onClick={closeMenu} style={mobileLinkStyle}>Services</Link>
        <Link href="/#process" onClick={closeMenu} style={mobileLinkStyle}>How We Work</Link>
        <Link href="/about" onClick={closeMenu} style={mobileLinkStyle}>About</Link>
        <Link href="/#contact" onClick={closeMenu} style={mobileLinkStyle}>Contact</Link>
        <Link
          href="/#contact"
          onClick={closeMenu}
          style={{
            display: "block",
            background: "var(--blue)",
            color: "#fff",
            padding: "14px 24px",
            borderRadius: "var(--radius-sm)",
            fontWeight: 600,
            fontSize: 15,
            textDecoration: "none",
            textAlign: "center",
            marginTop: 8,
            boxShadow: "var(--shadow-blue)",
          }}
        >
          Get Free Consultation
        </Link>
      </nav>

      <style>{`
        [data-theme="light"] .icon-sun { display: none; }
        [data-theme="dark"] .icon-moon { display: none; }
        .nav-text:hover { color: var(--text-primary) !important; }
        @media (max-width: 768px) {
          header { padding: 0 20px !important; }
          .desktop-nav { display: none !important; }
          .mobile-controls { display: flex !important; }
          .mobile-menu { display: block !important; }
        }
      `}</style>
    </>
  );
}

const navLinkStyle: React.CSSProperties = {
  color: "var(--text-muted)",
  textDecoration: "none",
  fontSize: 14.5,
  fontWeight: 500,
  transition: "color 0.2s",
};

const mobileLinkStyle: React.CSSProperties = {
  display: "block",
  padding: "14px 0",
  fontSize: 16,
  fontWeight: 500,
  color: "var(--text-secondary)",
  textDecoration: "none",
  borderBottom: "1px solid var(--border)",
  transition: "color 0.2s",
};
