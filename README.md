# Behavix frontend

Next.js 16 app for the Behavix product-analytics service. Serves the landing,
auth, dashboard (overview, written analysis, settings) and a `/demo` shop
wired to the real production API.

- **Live:** https://behavix.vercel.app
- **Backend:** https://github.com/Ailesh69/behavix-backend
- **Index:** https://github.com/Ailesh69/Behavix

## Tech

- Next.js 16 (App Router, Turbopack)
- React 19, TypeScript
- Tailwind CSS 3
- Recharts for the dashboard area chart
- Framer Motion for the hero + scroll reveal
- Groq-free; the backend calls the LLM

## Routes

| Path | What it is |
|------|------------|
| `/` | Landing. Tabbed code snippet in JavaScript, Python, Java and C. |
| `/login`, `/register` | Auth against the backend. Register is `{name, email, password}`. |
| `/dashboard` | Overview — totals, 30-day trends, top pages/buttons/features, suspicious IPs, recent events. |
| `/dashboard/insights` | On-request written analysis from `openai/gpt-oss-120b`. |
| `/dashboard/settings` | Workspace, API key, regenerate key. |
| `/demo` | Made-up store (4 categories, 24 products, real photos). Every click fires a real event against the production API. |
| `/demo/dashboard` | Public dashboard of the demo workspace. |

## Setup

```bash
git clone https://github.com/Ailesh69/behavix-frontend.git
cd behavix-frontend
npm install
npm run dev
```

Open http://localhost:3000.

Point at a local backend instead of the hosted one by setting
`NEXT_PUBLIC_API_URL`:

```bash
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 npm run dev
```

## Scripts

| Script | What it does |
|--------|--------------|
| `npm run dev` | Dev server with Turbopack. |
| `npm run build` | Production build. |
| `npm start` | Serve the built app. |
| `npm run lint` | ESLint. |

## Project structure

```
behavix-frontend/
├── public/                       static assets
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── insights/         written analysis on request
│   │   │   ├── settings/         workspace + API key
│   │   │   ├── layout.tsx        dashboard shell
│   │   │   └── page.tsx          overview, trends, top-N, suspicious IPs
│   │   ├── demo/
│   │   │   ├── pricing/          demo pricing page (fires events)
│   │   │   ├── products/         flat product list
│   │   │   ├── signup/           demo signup (fires events)
│   │   │   ├── catalog.ts        24 products, 4 categories, real photos
│   │   │   ├── page.tsx          category shop
│   │   │   └── track.ts          thin fetch wrapper for /events
│   │   ├── login/, register/     auth
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx              landing + tabbed code snippet
│   └── components/
│       ├── Auth.tsx              AuthShell + Field
│       ├── Logo.tsx              LogoMark + Logo
│       └── Motion.tsx            Reveal + PageEnter (framer-motion)
├── DESIGN.md                     visual system
├── PRODUCT.md                    product truth
└── next.config.ts
```

## Design system

`PRODUCT.md` records product truth. `DESIGN.md` records the visual system
derived from the shipped code (palette, type ramp, radii, component patterns,
chart style). `.impeccable/surfaces/all.md` holds the direction contract.

## Deploy

Vercel, on push to `main`. No build config required beyond the defaults.

## License

MIT. Built by Ailesh Sharma.
