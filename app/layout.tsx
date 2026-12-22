import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ThemeProvider from "./components/ThemeProvider";

const mona = Mona_Sans({ variable: "--font-mona", subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://qodeio.com"),
  title: { default: "QodeIO: from code to creation", template: "%s · QodeIO" },
  description:
    "QodeIO is a software studio in Accra, Ghana, building web, mobile and custom software since 2016.",
  openGraph: {
    title: "QodeIO: from code to creation",
    description: "A software studio in Accra building web, mobile and custom software since 2016.",
    url: "https://qodeio.com",
    siteName: "QodeIO",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicons/dark/favicon.svg", type: "image/svg+xml" },
      { url: "/favicons/dark/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicons/dark/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/dark/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicons/dark/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicons/dark/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicons/dark/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#050a1e" },
    { media: "(prefers-color-scheme: dark)", color: "#050a1e" },
  ],
};

// Applies a saved theme before first paint. The site is dark by default; light is the visitor's choice.
const themeScript = `(function(){try{var s=localStorage.getItem("qodeio-theme");if(s==="light"||s==="dark")document.documentElement.setAttribute("data-theme",s);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={mona.variable}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed inline script with no user input */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ThemeProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
