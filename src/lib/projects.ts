export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  accent: string;
  live: string;
  source: string;
  summary: string;
  problem: string;
  build: string[];
  highlight: { title: string; body: string };
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "quill",
    name: "Quill",
    tagline: "AI writing studio for marketing teams",
    category: "AI SaaS",
    accent: "#6d4aff",
    live: "https://quill-rosy-ten.vercel.app",
    source: "https://github.com/mikexander67-cloud/quill",
    summary:
      "A full AI content SaaS: marketing site, auth, dashboard, and an editor that turns a one-line brief into on-brand copy via the Claude API — with a graceful demo fallback so it never breaks.",
    problem:
      "Marketing teams burn hours turning the same briefs into channel-ready copy. Generic chat tools forget the brand voice and don't fit a team workflow.",
    build: [
      "Marketing site with live product preview, features, pricing, and CTAs",
      "Sign-in / sign-up screens and an authenticated dashboard with usage analytics",
      "AI editor: brief → channel/tone/brand-voice → generated draft, with inline refine actions",
      "Claude API route with a deterministic demo fallback so the public demo never fails",
    ],
    highlight: {
      title: "Never a broken demo",
      body: "The generation endpoint calls Claude when a key is present and falls back to a local generator otherwise — identical UX either way, zero API spend on a public link.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Claude API", "Tailwind v4"],
  },
  {
    slug: "pulse",
    name: "Pulse",
    tagline: "Product analytics dashboard",
    category: "Analytics SaaS",
    accent: "#34d399",
    live: "https://pulse-two-rosy-89.vercel.app",
    source: "https://github.com/mikexander67-cloud/pulse",
    summary:
      "A premium dark analytics dashboard: MRR and expansion charts, a retention cohort heatmap, an activation funnel, a customers table, and acquisition-channel breakdowns — all rendered live with Recharts.",
    problem:
      "Founders drown in numbers spread across Stripe, their database, and spreadsheets. They need one screen that answers: are we growing, who's churning, where do users drop off?",
    build: [
      "Overview with KPI sparklines, an MRR/expansion area chart, and a signups bar chart",
      "Reports: a weekly retention cohort heatmap and an activation funnel",
      "Searchable customers table with plan, MRR, and status badges",
      "Marketing site with a live dashboard preview, plus auth screens",
    ],
    highlight: {
      title: "Real charts, clean data layer",
      body: "Everything renders from one typed dataset via Recharts with custom tooltips and responsive containers. Swapping demo data for a real warehouse is a single isolated change.",
    },
    stack: ["Next.js 16", "Recharts", "TypeScript", "Tailwind v4", "Dark design system"],
  },
  {
    slug: "ledger",
    name: "Ledger",
    tagline: "Lightweight CRM with an interactive pipeline",
    category: "CRM / Internal tools",
    accent: "#4f46e5",
    live: "https://ledger-gamma-eosin.vercel.app",
    source: "https://github.com/mikexander67-cloud/ledger",
    summary:
      "A focused CRM built around a genuinely interactive deal pipeline: move deals between stages, add and remove them, and watch a probability-weighted forecast recalculate in real time.",
    problem:
      "Small sales teams don't need a 200-feature enterprise CRM. They need to know what's in the pipeline, what's likely to close, and what needs a nudge — fast.",
    build: [
      "Interactive 5-stage pipeline board with move / add / remove (real React state)",
      "Live derived metrics: open pipeline, weighted forecast, won totals, win rate",
      "Dashboard with value-by-stage breakdown and activity feed",
      "Contacts grid and settings with per-stage close probabilities; plus marketing + auth",
    ],
    highlight: {
      title: "Live derived state",
      body: "Forecast and stage totals are derived with useMemo rather than stored, so every number stays consistent the instant a deal moves — the logic that makes an app feel alive.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Stateful UI"],
  },
];

export const owner = {
  name: "Michael Ojiemeke",
  role: "SaaS Developer · Claude Code Specialist",
  blurb:
    "I design and build production-grade web apps and AI features — fast — by pairing senior engineering judgement with Claude Code. Full-stack TypeScript, clean architecture, deployable on day one.",
  // TODO: replace with your real Upwork profile URL
  upwork: "https://www.upwork.com/freelancers/YOUR-PROFILE",
  email: "curt.skene@curtskene.com",
};

export const services = [
  { title: "SaaS MVPs", body: "From idea to a deployed, attractive, working product — marketing site, auth, app, and all." },
  { title: "AI features & agents", body: "Claude-powered editors, assistants, and automations with production-grade fallbacks." },
  { title: "Dashboards & internal tools", body: "Data-dense admin panels, analytics, and CRMs that load fast and look great." },
  { title: "Rescue & finish", body: "Take an AI-generated or half-built app to production: typed, stable, deployable." },
];
