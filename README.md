# QodeIO: from code to creation

The website for **QodeIO**, a software studio in Accra, Ghana, building web, mobile and custom software since 2016. Live at [qodeio.com](https://qodeio.com).

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript** (strict)
- **Tailwind CSS 4**, plus design tokens in `app/tokens.css` and page styles in `app/globals.css`
- **Mona Sans**, loaded with `next/font/google`
- **Static export** (`output: "export"`): `npm run build` writes plain HTML, CSS and images to `out/`
- Hosted on **Cloudflare Pages**

## Getting started

Needs Node.js 22 (the version Cloudflare builds with).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run lint
```

To preview the production build locally, serve `out/` with any static server, for example `cd out && python3 -m http.server 3123`.

## Pages

| Route          | What it is                                                         |
| -------------- | ------------------------------------------------------------------ |
| `/`            | Home: hero, services, GetIn feature, more work, process, about, contact |
| `/services`    | The six services                                                   |
| `/about`       | The studio                                                         |
| `/work`        | All projects                                                       |
| `/work/getin`  | GetIn case study (e-ticketing with mobile money, live at getin.qodeio.com) |
| `/work/[slug]` | Case studies: Lotris, Oikos, goWayfa, Resu-Dog, DBA Analytics, TrendMarga |

## Project layout

```
app/
├── layout.tsx         # Fonts, metadata, theme script, header and footer
├── page.tsx           # Home page
├── tokens.css         # Colours, type scale, spacing (design tokens)
├── base.css           # Shared base rules
├── globals.css        # Page and component styles
├── about/  services/  work/
├── components/        # Header, Hero, Services, Process, WorkFeature, MoreWork, ProjectList, Contact, Footer, Logo, ...
└── lib/
    ├── site.ts        # Contact details and shared site data
    ├── work.ts        # Every project and case study (text, stage, stack, screenshots)
    └── theme.ts       # Light/dark switching and favicon swap
public/
├── brand/             # Wordmark SVGs (light and dark backgrounds)
├── favicons/          # Light and dark favicon sets
├── favicon.ico
└── work/<project>/    # Case-study screenshots (WebP)
```

## Adding or editing a case study

Edit `app/lib/work.ts`. Each project has a name, summary, sector, stage, platforms, stack, figures and sections of text. Put screenshots in `public/work/<slug>/` as WebP, and give each figure its real width and height. The `/work/<slug>` page is generated automatically at build time.

Use honest stage labels (Live, Delivered, In development, Prototype), and never add numbers, quotes or client logos that aren't real.

## Brand

- Wordmark: **Qode** in `#7D8895`, **IO** in `#0072CE`
- Tagline: *From Code to Creation*
- Dark theme by default. Visitors can switch to light, and the choice is saved in `localStorage` (`qodeio-theme`). The favicon set switches with the theme.

## Branches and deploys

| Branch    | Deploys to                                        |
| --------- | ------------------------------------------------- |
| `dev`     | Not deployed; day-to-day work                     |
| `staging` | https://staging.qodeio.pages.dev (preview)        |
| `prod`    | https://qodeio.com and https://www.qodeio.com     |

Cloudflare Pages builds each push with `npm run build` and publishes `out/`. The workflow is: work on `dev`, merge into `staging` and check the preview, then merge into `prod`.

## Email

`hello@qodeio.com` uses Cloudflare Email Routing, which forwards incoming mail to the team inbox.

---

© 2016–2026 QodeIO
