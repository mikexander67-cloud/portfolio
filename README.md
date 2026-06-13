# Michael Ojiemeke — Portfolio

A portfolio site showcasing three production-grade SaaS products designed and built with
Claude Code, each with a live demo, source code, and a case study.

> Next.js 16 · React 19 · TypeScript · Tailwind v4.

## The projects

| Project | What it is | Live | Source |
|---------|------------|------|--------|
| **Quill** | AI writing studio (Claude API) | https://quill-rosy-ten.vercel.app | https://github.com/mikexander67-cloud/quill |
| **Pulse** | Product analytics dashboard | https://pulse-two-rosy-89.vercel.app | https://github.com/mikexander67-cloud/pulse |
| **Ledger** | CRM with an interactive pipeline | https://ledger-gamma-eosin.vercel.app | https://github.com/mikexander67-cloud/ledger |

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Customize

- Projects, services, and contact details live in [`src/lib/projects.ts`](src/lib/projects.ts).
- **Set your real Upwork URL** in that file (look for the `TODO` next to `upwork`).
- Case study pages are generated from the same data at `/work/[slug]`.

## Deploy

Standard Next.js → Vercel in ~2 minutes (zero config).
