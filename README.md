# IEDC ECE — IEM Salt Lake

Official web platform for the **Innovation and Entrepreneurship Development Center (IEDC), Department of Electronics & Communication Engineering (ECE), Institute of Engineering & Management (IEM), Salt Lake, Kolkata**.

Built with React, TypeScript, Vite, Tailwind CSS, and Express.js, the platform showcases faculty and student leadership, funded research, patents, publications, incubated startups, industry consultancy engagements, achievements, flagship events, and an installable mobile/tablet Progressive Web App (PWA) experience.

---

## Key Features

- **Home & Opportunities Hub**
  - Preloaded hero slideshow, institutional branding, quick navigation cards, and impact counters.
  - **Opportunities** section featuring **Startup Funding**, **Grant Aid**, and **Internships** (backed by Notion API integration with built-in fallback data).
- **People & Committees (`/people`)**
  - Faculty leadership profiles and 10 student committees (*Operation, Software, Management, Hardware, Entrepreneurship, Inventory, Social Media, Graphics, Publications & Patents, Events*) with direct LinkedIn links.
- **Innovation & Research**
  - **Research Verticals** (`/research-verticals`) — Core ECE research focus areas.
  - **Sponsored Research** (`/innovation/grants`) — Separated into **Govt.** (ISRO Respond project with Jadavpur University) and **In-house** (IEM Grant-in-Aid & Industry MoU projects), with search, domain filters, dossier modals, and CSV export.
  - **Projects** (`/innovation/projects`) — Equal-value showcase of student & faculty video demonstrations (YouTube) and hardware/embedded prototypes.
  - **Patents** (`/innovation/patents`) — Indian IPO patents and UK IPO registered designs with search, status/jurisdiction filters, dossier modals, and CSV export.
  - **Publications** (`/innovation/publications`) — **Journals**, **Conferences**, and **Books & Book Chapters** organized by academic year, each with **CSV export** (all years or per academic year).
  - **Start-ups** (`/innovation/startups`) — Incubated student ventures (*EDUTECH AI*, *ARGUS*, *AsPER*).
  - **Consultancy** (`/consultancy`) — IEDC ECE Lab consultancy engagements (*Xensara Inc., USA*, *SARACA Solutions*, *GreenAI Services Pvt. Ltd.*) and financial summary.
- **Achievements (`/innovation/achievements`)**
  - Student innovation honors across *Tata Young Innovator*, *Viksit Bharat Young Leaders Dialogue*, *SBI Youth Ideathon*, and *বাংলা ভাষায় বিজ্ঞান সম্মেলন*.
- **Events & Gallery (`/events`, `/gallery`)**
  - Dedicated pages for *Bengal E-Summit (2024, 2025, 2026)*, *The Triwizard Trials 2025*, and *National Science Day 2024*.
  - Chronological multi-event photo gallery with event filter pills and lightbox viewer.
- **Responsive Design & PWA Support**
  - Optimized for phone, iPad/tablet, and desktop viewports with WCAG 2.1 AA contrast and keyboard navigation.
  - **Add to Home Screen** (`manifest.webmanifest`, service worker `sw.js`, iOS Safari & Android Chrome install guide) surfaced on mobile/tablet browsers.

---

## Tech Stack

### Frontend
- **React 18** + **TypeScript**
- **Vite** for fast development and production bundling
- **Tailwind CSS** + **shadcn/ui** (Radix UI primitives)
- **Framer Motion** for animations and transitions
- **Wouter** for client-side routing
- **TanStack Query** for API state management

### Backend & Tooling
- **Express.js** + **TypeScript** (`server/` and `api/` for Vercel serverless deployment)
- **Notion SDK (`@notionhq/client`)** for live opportunities data
- **Drizzle ORM** + **Zod** (optional PostgreSQL or in-memory storage)

---

## Project Structure

```text
ECE/
├── api/                         # Vercel serverless entrypoints
├── attached_assets/             # Faculty, student, achievement & event media
├── client/
│   ├── index.html               # HTML template + PWA meta tags
│   ├── public/                  # Static PWA assets (manifest.webmanifest, sw.js, icons/)
│   └── src/
│       ├── assets/              # Bundled event & gallery images
│       ├── components/          # Layout, Navigation, Footer, InstallAppButton, UI primitives
│       ├── data/                # Publications & In-house Grant-in-Aid datasets
│       ├── lib/                 # Query client & shared CSV export helper
│       └── pages/               # Home, About, People, Events, Gallery, Consultancy & Innovation pages
├── server/                      # Express app, Vite middleware, routes & storage
├── shared/                      # Shared TypeScript schemas
├── package.json
└── vercel.json
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 18`
- **npm**

### Installation

```bash
git clone https://github.com/sutavrario/iedc-ece.git
cd iedc-ece
npm install
```

### Environment Variables (Optional)
Create a `.env` file in the root directory if using Notion sync or PostgreSQL:

```env
NOTION_TOKEN=your_notion_integration_token
DATABASE_URL=your_postgresql_connection_string
```

### Running Locally

```bash
# Start full-stack dev server (Express + Vite HMR) on http://localhost:5000
npm run dev
```

Additional development scripts:
- `npm run dev:vite` — Frontend-only Vite server (`http://localhost:5173`)
- `npm run dev:server` — Backend Express server

### Production Build & Type Check

```bash
npm run check   # TypeScript type check (tsc)
npm run build   # Builds frontend (dist/public) and server bundle (dist/index.js)
npm start       # Starts production server
```

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Run full-stack development server with hot reload |
| `npm run build` | Build frontend (`vite build`) and backend (`esbuild`) |
| `npm run vercel-build` | Build frontend static assets for Vercel |
| `npm start` | Start production Express server |
| `npm run check` | Run TypeScript compiler check (`tsc`) |
| `npm run db:push` | Push Drizzle schema to PostgreSQL |

---

## License

MIT License
