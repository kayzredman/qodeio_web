# QodeIO — From Code to Creation

A modern, professional website for **QodeIO**, a forward-thinking tech studio crafting cutting-edge digital solutions for startups and entrepreneurs. Built with Next.js 16, featuring a dual light/dark theme with dynamic favicon switching.

---

## Tech Stack

| Layer          | Technology                                                  | Version |
| -------------- | ----------------------------------------------------------- | ------- |
| **Framework**  | [Next.js](https://nextjs.org/) (App Router)                 | 16.1.6  |
| **Language**   | TypeScript (strict mode)                                    | 5.x     |
| **UI Library** | React                                                       | 19.2.3  |
| **Styling**    | Tailwind CSS (v4, CSS-based config) + CSS custom properties | 4.x     |
| **Bundler**    | Turbopack (via Next.js)                                     | —       |
| **Linting**    | ESLint + eslint-config-next                                 | 9.x     |
| **Fonts**      | Geist Sans + Geist Mono (via `next/font/google`)            | —       |
| **Deployment** | Optimized for Vercel                                        | —       |

---

## Brand Identity

### Colors

| Token              | Hex       | Usage                                   |
| ------------------ | --------- | --------------------------------------- |
| **Blue (Primary)** | `#0072CE` | CTAs, links, accents, highlights        |
| **Blue Dark**      | `#005BA1` | Hover states, gradients                 |
| **Blue Light**     | `#3A9BDC` | Gradient endpoints, dark mode text glow |
| **Gray Logo**      | `#7D8895` | "Qode" text in logo                     |
| **Dark Navy**      | `#0B1120` | Dark mode background                    |
| **Dark Section**   | `#0f172a` | Stats strip, footer, CTA banner         |

### Logo

The QodeIO logo is a typographic wordmark:

- **"Qode"** — rendered in Gray Logo (`#7D8895`)
- **"IO"** — rendered in Blue (`#0072CE`)
- Font: Inter / Geist Sans, weight 800, letter-spacing -0.5px

### Favicons

Two favicon variants that switch dynamically with the theme:

| Variant              | Design                                                 | When Used          |
| -------------------- | ------------------------------------------------------ | ------------------ |
| **Light (Option A)** | Blue gradient rounded square + white bold "Q"          | Light theme active |
| **Dark (Option B)**  | Navy rounded square + gray "Q" + blue "i", blue border | Dark theme active  |

**Standard sizes generated:** 16×16, 32×32, 48×48, 64×64, 180×180 (Apple Touch), 192×192 (Android Chrome), 512×512 (Android splash), SVG (scalable).

### Typography

| Font       | Variable            | Usage                    |
| ---------- | ------------------- | ------------------------ |
| Geist Sans | `--font-geist-sans` | Body text, headings, UI  |
| Geist Mono | `--font-geist-mono` | Code snippets (reserved) |

### Theme System

- CSS custom properties on `[data-theme="light"]` / `[data-theme="dark"]`
- Toggle stored in `localStorage` key: `qodeio-theme`
- Respects system preference via `prefers-color-scheme` media query
- Smooth transitions: `0.35s cubic-bezier(0.4, 0, 0.2, 1)`

---

## Project Structure

```
qodeio_web/
├── app/
│   ├── globals.css              # Theme variables, shared styles, buttons, responsive
│   ├── layout.tsx               # Root layout (fonts, metadata, ThemeProvider wrapper)
│   ├── page.tsx                 # Home page (composes all section components)
│   ├── about/
│   │   └── page.tsx             # About page
│   ├── services/
│   │   └── page.tsx             # Services page
│   └── components/
│       ├── ThemeProvider.tsx     # Client: theme detection, favicon switching
│       ├── Header.tsx           # Client: frosted glass nav, theme toggle, CTA
│       ├── Hero.tsx             # Split hero with floating badges, gradient text
│       ├── StatsStrip.tsx       # Dark stats bar (9+ years, 50+ projects, etc.)
│       ├── Services.tsx         # 6-card service grid with hover effects
│       ├── CTABanner.tsx        # Always-dark CTA section with glow
│       ├── Process.tsx          # 4-step process with border dividers
│       ├── About.tsx            # Split layout with values grid
│       ├── Testimonials.tsx     # 3-card testimonial grid
│       ├── ContactCTA.tsx       # Centered contact card with dual CTAs
│       └── Footer.tsx           # Client: 4-column footer, subscribe form, socials
├── public/
│   ├── favicon.png              # Default 32×32 favicon
│   ├── favicons/
│   │   ├── light/               # Option A favicons (all sizes + SVG)
│   │   └── dark/                # Option B favicons (all sizes + SVG)
│   └── images/
│       ├── logo.png
│       ├── about_bkg.png
│       └── services_bkg.png
├── package.json
├── tsconfig.json                # Strict mode, @/* path alias
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs           # Tailwind v4 PostCSS plugin
└── mockup-final.html            # Approved design mockup (source of truth)
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm, yarn, pnpm, or bun

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

---

## Pages & Sections

| Route       | Sections                                                                                  |
| ----------- | ----------------------------------------------------------------------------------------- |
| `/` (Home)  | Hero → Stats Strip → Services → CTA Banner → Process → About → Testimonials → Contact CTA |
| `/about`    | About section (reuses component)                                                          |
| `/services` | Services section (reuses component)                                                       |

---

## Design Reference

The approved design mockup is `mockup-final.html` at the project root. It contains the complete HTML/CSS specification for all sections in both light and dark themes. All component implementations are faithful reproductions of this mockup using inline styles with CSS custom properties.

---

## Key Design Decisions

- **Inline styles with CSS variables** — Components use inline `style` props referencing CSS custom properties for reliable theme switching, rather than trying to translate complex mockup CSS into Tailwind utility classes.
- **Component-scoped `<style>` blocks** — Each component includes its own `<style>` tag for pseudo-elements (::before, :hover), CSS Grid layouts, and responsive breakpoints that can't be expressed as inline styles.
- **Dynamic favicons** — `ThemeProvider` and `Header` both call `updateFavicons()` to swap `<link>` tag `href` attributes when the theme changes.
- **Always-dark sections** — Footer and CTA Banner use hardcoded dark colors regardless of theme, consistent with the design.

---

© 2016–2026 QodeIO. All rights reserved.
