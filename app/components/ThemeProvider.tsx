"use client";

import { useEffect } from "react";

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

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const saved = localStorage.getItem("qodeio-theme");
    let theme = "light";
    if (saved === "dark" || saved === "light") {
      theme = saved;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
    document.documentElement.setAttribute("data-theme", theme);
    updateFavicons(theme);

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("qodeio-theme")) {
        const t = e.matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", t);
        updateFavicons(t);
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return <>{children}</>;
}
