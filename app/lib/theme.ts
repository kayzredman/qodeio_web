export type Theme = "light" | "dark";

const ICONS: Array<[string, string]> = [
  ['link[rel="icon"][type="image/svg+xml"]', "favicon.svg"],
  ['link[rel="icon"][sizes="16x16"]', "favicon-16x16.png"],
  ['link[rel="icon"][sizes="32x32"]', "favicon-32x32.png"],
  ['link[rel="icon"][sizes="48x48"]', "favicon-48x48.png"],
  ['link[rel="icon"][sizes="192x192"]', "android-chrome-192x192.png"],
  ['link[rel="icon"][sizes="512x512"]', "android-chrome-512x512.png"],
  ['link[rel="apple-touch-icon"]', "apple-touch-icon.png"],
];

export function updateFavicons(theme: Theme) {
  for (const [sel, file] of ICONS) {
    const el = document.querySelector<HTMLLinkElement>(sel);
    if (el) el.href = `/favicons/${theme}/${file}`;
  }
}

export function currentTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function setTheme(theme: Theme, persist: boolean) {
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) localStorage.setItem("qodeio-theme", theme);
  updateFavicons(theme);
}

export function toggleTheme() {
  setTheme(currentTheme() === "light" ? "dark" : "light", true);
}
