import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ThemeProvider from "./components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QodeIO - From Code to Creation",
  description:
    "Building Tomorrow's Digital Solutions - Innovative tech services and solutions",
  icons: {
    icon: [
      { url: "/favicons/light/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicons/light/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/light/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicons/light/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicons/light/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicons/light/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        style={{ margin: 0 }}
      >
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
