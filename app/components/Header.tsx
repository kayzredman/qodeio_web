"use client";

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
  return (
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

      <nav style={{ display: "flex", gap: 32, alignItems: "center" }}>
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

      <style jsx>{`
        [data-theme="light"] .icon-sun { display: none; }
        [data-theme="dark"] .icon-moon { display: none; }
        .nav-text:hover { color: var(--text-primary) !important; }
        @media (max-width: 768px) {
          header { padding: 0 20px !important; }
          .nav-text { display: none !important; }
          nav { gap: 12px !important; }
        }
      `}</style>
    </header>
  );
}

const navLinkStyle: React.CSSProperties = {
  color: "var(--text-muted)",
  textDecoration: "none",
  fontSize: 14.5,
  fontWeight: 500,
  transition: "color 0.2s",
};
