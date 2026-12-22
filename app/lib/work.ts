export type Figure = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  tall?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  /** One line for the index and the page head */
  summary: string;
  sector: string;
  /** Where it stands today, said plainly */
  stage: string;
  platforms: string;
  stack: string;
  figures: Figure[];
  rows: { heading: string; items: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "getin",
    name: "GetIn",
    summary: "Event ticketing for Ghana, paid by mobile money or card.",
    sector: "Events and payments",
    stage: "Live",
    platforms: "Web, organiser dashboard, gate scanner",
    stack: "Next.js, mobile money payments",
    figures: [],
    rows: [],
  },
  {
    slug: "lotris",
    name: "Lotris",
    summary: "An IT help desk that measures itself: tickets, queues, SLAs and KPIs in one place.",
    sector: "IT operations",
    stage: "Delivered",
    platforms: "Web app, mobile pager, scheduled reports",
    stack: "TypeScript, REST API, Microsoft Entra sign-in, on-premises or cloud",
    figures: [
      {
        src: "/work/lotris/kpis.webp",
        width: 2352,
        height: 1092,
        alt: "Lotris KPI screen with an overall score and six KPI cards, each showing the current value against its target",
        caption: "KPIs against their targets, with sample data",
      },
    ],
    rows: [
      {
        heading: "The problem",
        items: [
          "IT teams answer tickets all day but rarely see whether they are getting better.",
          "SLAs live in spreadsheets, and the monthly report takes someone a week.",
        ],
      },
      {
        heading: "What it does",
        items: [
          "Tracks every ticket from open to closed, with team queues that assign work by SLA.",
          "Scores each person, team and department against targets the manager sets.",
          "Sends the PDF and Excel reports on a schedule, so nobody builds them by hand.",
          "Searches past fixes and suggests a root cause when a fault comes back.",
          "Pages the engineer on call from a phone.",
        ],
      },
      {
        heading: "What we built",
        items: [
          "The product end to end: the web app, the API behind it and the mobile pager.",
          "Many organisations on one install, each kept apart, with single sign-on through Microsoft Entra.",
          "It runs on the customer's own servers or in the cloud.",
        ],
      },
      {
        heading: "Where it stands",
        items: ["Delivered and running on-premises."],
      },
    ],
  },
  {
    slug: "oikos",
    name: "Oikos",
    summary: "Church management in one place: members, giving, messages and a branded app.",
    sector: "Faith and community",
    stage: "In development",
    platforms: "Admin web, public website, member app for iOS and Android",
    stack: "TypeScript, Postgres, Redis, Docker",
    figures: [
      {
        src: "/work/oikos/admin.webp",
        width: 2344,
        height: 1420,
        alt: "Oikos admin dashboard for a sample church, with member and giving totals, Sunday attendance and new visitors awaiting follow-up",
        caption: "The admin dashboard, with a sample church",
      },
      {
        src: "/work/oikos/giving.webp",
        width: 564,
        height: 1212,
        alt: "Oikos member app confirming a gift paid by mobile money, with the receipt",
        caption: "A gift received in the member app",
        tall: true,
      },
    ],
    rows: [
      {
        heading: "The problem",
        items: [
          "A church keeps its members in one place, its giving in another and its messages in a WhatsApp group.",
          "Visitors arrive on Sunday and nobody follows up by Wednesday.",
        ],
      },
      {
        heading: "What it does",
        items: [
          "Keeps members, families and visitors together, with follow-ups assigned to a leader.",
          "Takes tithes and offerings by mobile money or card and matches them to the bank on its own.",
          "Sends messages by push, SMS, email and WhatsApp from one screen.",
          "Gives each church its own app, in its own colours, with devotionals and sermons.",
          "Handles several branches and nine roles, each seeing only what they should.",
        ],
      },
      {
        heading: "What we built",
        items: [
          "The admin web, the public website and the member app, all on one API.",
          "A design system that takes a church's logo and two colours and themes everything from them.",
        ],
      },
      {
        heading: "Where it stands",
        items: ["In development. The aim is a church set up and running in under an hour."],
      },
    ],
  },
  {
    slug: "gowayfa",
    name: "goWayfa",
    summary: "A local companion for visitors to West Africa, starting in Abidjan, that works offline.",
    sector: "Travel",
    stage: "In development",
    platforms: "iOS and Android, with a web companion",
    stack: "Flutter, Go, Rust, offline map packs",
    figures: [
      {
        src: "/work/gowayfa/map.webp",
        width: 706,
        height: 1580,
        alt: "goWayfa map of Abidjan, marked offline ready, with saved places and nearby essentials",
        caption: "The offline map",
        tall: true,
      },
      {
        src: "/work/gowayfa/driverfull.webp",
        width: 706,
        height: 1580,
        alt: "goWayfa driver card in large French text, giving a hotel address as directions from a landmark",
        caption: "A card to show the driver",
        tall: true,
      },
      {
        src: "/work/gowayfa/lensover.webp",
        width: 706,
        height: 1580,
        alt: "goWayfa App Lens placing English captions under a French ride-hailing app",
        caption: "English captions over a local app",
        tall: true,
      },
    ],
    rows: [
      {
        heading: "The problem",
        items: [
          "A visitor lands in Abidjan with no local SIM, no French and no idea which apps people use.",
          "Addresses are given by landmark, and the driver may speak Dioula or Nouchi.",
        ],
      },
      {
        heading: "What it does",
        items: [
          "An offline map with the places that matter in the first hour: hotel, pharmacy, money, food.",
          "A driver card that shows the address in large French text and reads it aloud.",
          "Translation by text, camera and face-to-face conversation.",
          "Captions in English over the local apps for rides, food and mobile money.",
          "Trips with verified local guides, and an emergency card that works without signal.",
        ],
      },
      {
        heading: "What we built",
        items: [
          "The product design and all twelve core screens, for iOS and Android.",
          "The app and its services, with signed city packs that download once and work offline.",
        ],
      },
      {
        heading: "Where it stands",
        items: ["In development, with Abidjan as the first city."],
      },
    ],
  },
  {
    slug: "resu-dog",
    name: "Resu-Dog",
    summary: "Rewrites a CV for the job in front of you, and is honest about the gaps.",
    sector: "Careers",
    stage: "Built, not yet launched",
    platforms: "Web, iOS and Android",
    stack: "Next.js, Expo, OpenAI, Redis",
    figures: [
      {
        src: "/work/resu-dog/results.webp",
        width: 2480,
        height: 1360,
        alt: "Resu-Dog results for a sample CV and job: a job-match score of 74, up from 46 before the rewrite",
        caption: "Scores before and after, for a sample CV and job",
      },
      {
        src: "/work/resu-dog/gaps.webp",
        width: 1664,
        height: 1102,
        alt: "Resu-Dog skills gap analysis: matched, transferable and missing skills, with a next step for each gap",
        caption: "The skills gap analysis, with honest next steps",
      },
    ],
    rows: [
      {
        heading: "The problem",
        items: [
          "Most CVs are read by software before a person, and good people are filtered out over wording.",
          "Tools that fix this often invent skills, which falls apart at the interview.",
        ],
      },
      {
        heading: "What it does",
        items: [
          "Takes a CV and a job description, and rewrites the CV for that job.",
          "Scores the CV before and after, and says how likely a recruiter is to shortlist it.",
          "Shows which skills match, which are missing and how to close each gap.",
          "Writes a cover letter, and builds a CV from scratch for people without one.",
          "Never adds a skill the person does not have.",
        ],
      },
      {
        heading: "What we built",
        items: ["The web app, the mobile app, and the AI pipeline that rewrites and scores."],
      },
      {
        heading: "Where it stands",
        items: ["Built and working, ahead of a public launch."],
      },
    ],
  },
  {
    slug: "dba-analytics",
    name: "DBA Analytics",
    summary: "One dashboard for database backups across SQL Server, Oracle and MySQL.",
    sector: "Data and infrastructure",
    stage: "Working build",
    platforms: "Web dashboard, scheduled collectors",
    stack: "Node.js, Python, Postgres, Docker",
    figures: [
      {
        src: "/work/dba-analytics/dashboard.webp",
        width: 2880,
        height: 1652,
        alt: "DBA Analytics dashboard with backup success rates by database type, RPO status per database, daily backup size and backup durations",
        caption: "The backup dashboard, with a sample fleet of databases",
      },
    ],
    rows: [
      {
        heading: "The problem",
        items: [
          "Each database checks its own backups its own way, so a failed backup can go unseen for days.",
          "Nobody wants to find out during a restore.",
        ],
      },
      {
        heading: "What it does",
        items: [
          "Checks the backups on every SQL Server, Oracle and MySQL server, every hour.",
          "Shows the state of all of them on one dashboard, with history and trends.",
          "Raises an alert when a backup fails or does not run, and sends the report.",
        ],
      },
      {
        heading: "What we built",
        items: [
          "The collectors, the store they report to, and the dashboard.",
          "Server passwords stay encrypted in the database.",
          "It runs as four containers, so it installs in one step.",
        ],
      },
      {
        heading: "Where it stands",
        items: ["A working build, ready for a team to install."],
      },
    ],
  },
  {
    slug: "trendmarga",
    name: "TrendMarga",
    summary: "An online store, and the admin to run it: products, orders, payments and customers.",
    sector: "Retail",
    stage: "Prototype",
    platforms: "Web storefront and admin",
    stack: "Next.js, TypeScript",
    figures: [
      {
        src: "/work/trendmarga/storefront.webp",
        width: 2376,
        height: 2640,
        alt: "TrendMarga storefront with a hero banner, product categories and clothing for sale",
        caption: "The storefront, with sample products",
      },
      {
        src: "/work/trendmarga/product.webp",
        width: 2400,
        height: 1680,
        alt: "TrendMarga product page for a grey oversized tee, with size, colour, quantity and checkout buttons",
        caption: "A product page, with size and colour options",
      },
    ],
    rows: [
      {
        heading: "What it does",
        items: [
          "A storefront with product pages and a cart.",
          "An admin with a sales dashboard, products, payments and users.",
        ],
      },
      {
        heading: "Where it stands",
        items: ["An early prototype: the storefront and admin are in place, and the checkout is next."],
      },
    ],
  },
];

export const caseStudies = projects.filter((p) => p.slug !== "getin");

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
