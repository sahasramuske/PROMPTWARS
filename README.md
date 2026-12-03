<div align="center">

# CareerOS — AI-Powered Career Operating System

### *From Career Confusion to Career Clarity*

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-2.5%20Flash-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Cloud Run Ready](https://img.shields.io/badge/Cloud%20Run-Dockerfile%20Ready-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)](Dockerfile)

**An integrated, AI-powered career ecosystem connecting every stage of a student's journey — not a disconnected quiz, resume builder, or generic chatbot.**

</div>

---

## Problem Statement Alignment

Students navigating early tech careers often face **fragmented guidance**: a career quiz on one site, static course lists on another, guesswork for portfolio projects, and a generic AI chat that knows nothing about their degree, skills, or goals.

**CareerOS** solves this by uniting **all 8 stages of the student journey** around a single shared profile and real-time intelligence engine:

```text
Discover → Plan → Learn → Build → Participate → Present → Apply → Grow
```

Every action in any module automatically updates the student's **Career Readiness Radar**, **Next Best Move** recommendation, **Explainable Job Compatibility**, and **AI Career Agent** context.

```mermaid
flowchart LR
  P["Shared StudentContext & intelligenceEngine"] --> D["01 Discover<br/>4-Step Assessment"]
  P --> R["02 Plan<br/>Weekly & Monthly Roadmap"]
  P --> L["03 Learn<br/>Gap-Mapped Courses"]
  P --> B["04 Build<br/>Project Showcase"]
  P --> O["05 Participate<br/>Hackathons & Events"]
  P --> I["06 Present<br/>AI Identity & Resume"]
  P --> J["07 Apply<br/>Explainable Job Match"]
  P --> A["08 Grow<br/>Profile-Aware AI Agent"]
  D -->|Match & Gaps| R
  L -->|Completed Skills| J
  B -->|Shipped Builds| I
  A <-->|Live Context & Depth Control| P
```

---

## Connected Modules & Core Features

| Module | Route | Purpose & Live Cross-Module Sync |
|---|---|---|
| **Landing Experience** | `/` | Interactive showcase of the 8-stage pipeline with 1-click **Demo Student (Aarav Sharma)** onboarding or fresh assessment launch. |
| **Central Dashboard** | `/dashboard` | Live **Career Readiness Radar** (`Recharts`), animated `CountUp` KPIs, 8-stage completion tracker, study streak logger, and **"Your Next Best Move"** dynamic CTA. |
| **01 — Discover** | `/discover` | 4-step **Stepper** assessment capturing academics, interests, work style, and skills; ranks 10 tech careers with explainable match percentages and skill gaps. |
| **02 — Roadmap** | `/roadmap` | Adaptive **Monthly Phases** (`StatusMark` progress rings) & **Weekly View** calibrated to study hours/week, plus swipeable **Personal Study Goals**. |
| **03 — Learn & Upskill** | `/learn` | Curated free & paid courses mapped directly to missing career skills; completing a resource raises skill coverage across Dashboard & Jobs. |
| **04 — Build & Showcase** | `/projects` | Difficulty-tiered project blueprints, milestone tracking, custom build creator, and portfolio gallery synced to Resume & AI Agent. |
| **05 — Opportunities** | `/opportunities` | Filterable hackathons, coding competitions, OSS programs, and workshops with bookmarking and transparent **Sample / Demo** labeling. |
| **06 — Identity** | `/identity` | Editable profile, **AI Identity Optimizer** (grounded strictly in real saved skills & builds), and a print-ready **Resume Preview** (`Print / Save PDF`). |
| **07 — Internships & Jobs** | `/jobs` | Clearly labeled sample internships/roles ranked by **Explainable Compatibility** (matched skills, missing skills, actionable next steps). |
| **08 — AI Career Agent** | `/agent` | Profile-aware mentor powered by **Google Gemini (`gemini-2.5-flash`)** with instant **Rule-Based Contextual Fallback**, `@` context tags, `/` slash commands, and live thinking traces. |

---

## Motion, Animations & Interactive UI Effects

CareerOS uses purposeful micro-interactions and **React Bits** components (with automatic `prefers-reduced-motion` support) to reduce cognitive friction and turn career planning into an engaging operating system:

- **Cosmic Hero & Visual Depth (`LandingPage`):** `AuroraBackground`, `LightRays`, `LaserFlow`, `BlurText`, `ShinyText`, `CardNav`, `MagicBento`, and `GlassIcons` guide students visually through all 8 connected stages.
- **Spotlight & Priority Guidance (`Dashboard`):** `SpotlightCard`, `CountUp`, `AnimatedList`, `ReadinessRing`, and `StarBorder` highlight **Your Next Best Move** and real-time readiness metrics.
- **Fluid Guided Onboarding (`01 Discover`):** `Stepper` animates transitions cleanly across Academics, Interests, Skills & Goals, and Match Review with linear step validation.
- **Live Tactile Task Tracking (`02 Roadmap`):** `StatusMark` morphs between `pending`, determinate `running` progress rings, and `done` checkmarks per phase; `SwipeRow` enables natural swipe-left deletion on personal goals.
- **Next-Gen AI Command Surface (`08 AI Career Agent`):**
  - `ThoughtLine` streams a live, collapsible reasoning trace (`Reading target & skills` → `Checking roadmap gaps` → `Formulating guidance`) with a sub-second timer.
  - `PromptBar` adds `@Profile` / `@Roadmap` / `@Projects` / `@Resume` context tagging, `/next-skill` / `/internship-check` / `/mock-interview` / `/resume-audit` slash commands, a response-depth slider (`Concise` / `Balanced` / `Deep Dive`), and an animated morphing Send/Stop button (`AbortController`).
- **Workspace Navigation & Safety (`AppLayout`):** `BranchedMenu` collapsible sidebar tree, `Ctrl+K` / `Cmd+K` **Command Palette** for instant navigation, and `HoldButton` hold-to-confirm protection against accidental workspace resets.

---

## Engineering Standards (Security, Efficiency, Testing & Accessibility)

- **Security:** `x-powered-by` disabled, `trust proxy` enabled for Cloud Run, strict security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`), per-IP API rate limiting (`429` + `Retry-After`), `256 KB` payload cap, malformed JSON `400` handling, strict request/history validation, prompt-injection grounding, `15s` AI timeout with graceful fallback, and non-root Docker runtime.
- **Efficiency:** All 10 pages are code-split via `React.lazy` + `<Suspense>`, vendor dependencies are split into dedicated `manualChunks` (`react-vendor`, `charts-vendor`, `motion-vendor`, `icons-vendor`), hashed static assets use `1y` immutable caching, and the server handles `SIGTERM`/`SIGINT` cleanly.
- **Accessibility (a11y):** Semantic landmarks (`<aside>`, `<header>`, `<main id="main-content">`), `Skip to main content` link, `aria-expanded` / `aria-haspopup` / `aria-label` controls, global `:focus-visible` keyboard outlines, and full `prefers-reduced-motion` compliance.
- **Automated Testing:**
  - **Backend (`node --test`):** Unit tests for contextual fallback AI + HTTP integration tests covering health, security headers, input validation, malformed JSON, 404s, and rate limiting.
  - **Frontend (`vitest run`):** Unit tests for skill alias normalization, skill-gap matching, career ranking, effective skill aggregation, and roadmap calibration.

---

## Project Architecture

```text
PROMPTWARS/
├── package.json                  # Unified scripts: dev, build, start, test, install:all
├── Dockerfile                    # Multi-stage non-root Cloud Run container (API + built SPA)
├── .dockerignore
├── .env.example                  # Safe environment variable template
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── tests/
│   │   ├── fallbackAiService.test.js
│   │   └── apiSecurity.test.js   # HTTP integration, validation, headers & rate-limit tests
│   └── src/
│       ├── app.js                # Express factory, CORS, rate limit & production SPA hosting
│       ├── config/env.js         # Safe env parsing & Gemini readiness checks
│       ├── controllers/          # Input sanitization & schema validation
│       ├── middleware/           # Security headers, rate limiter, 404 & error handlers
│       ├── routes/               # /api/health, /api/ai/chat, /api/ai/identity-suggestions
│       ├── services/
│       │   ├── geminiService.js  # @google/genai integration + 15s timeout & fallback
│       │   └── fallbackAiService.js
│       └── server.js             # Server bootstrap & graceful shutdown
└── frontend/
    ├── index.html
    ├── vite.config.ts            # Dev /api proxy + production vendor chunking
    └── src/
        ├── components/           # Reusable UI primitives + React Bits animations
        ├── context/              # Shared StudentContext + ToastContext
        ├── data/                 # Careers, learning links, project blueprints, sample datasets
        ├── layouts/              # Sidebar, BranchedMenu, notifications & CommandPalette
        ├── pages/                # Route-split Landing, Dashboard & Modules 01-08
        ├── services/             # intelligenceEngine.ts (+ tests), storageService.ts, apiService.ts
        ├── types/                # Strict TypeScript domain interfaces
        └── utils/                # Skill normalization & matching helpers (+ tests)
```

---

## Local Setup & Commands

### 1. Prerequisites
- **Node.js** v20+ and **npm**

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Configure Environment Variables *(Optional for Gemini)*
Copy `backend/.env.example` to `backend/.env`:
```bash
PORT=5000
FRONTEND_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_google_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```
> Without `GEMINI_API_KEY`, CareerOS automatically runs in **Rule-Based Contextual Fallback** mode with zero crashes.

### 4. Run Development Servers
```bash
npm run dev
```
- **Frontend:** `http://localhost:5173`
- **Backend Health:** `http://localhost:5000/api/health`

### 5. Run Tests & Production Build
```bash
# Run all backend & frontend automated tests
npm test

# Typecheck and build optimized production bundle
npm run build

# Run unified production server (serves frontend/dist + /api)
npm start
```

---

## Deploy to Google Cloud Run (Single Command)

CareerOS includes a production multi-stage [Dockerfile](Dockerfile) serving both the React frontend and Express `/api/*` backend on port `8080`.

From **Google Cloud Shell** (or any terminal with `gcloud` authenticated):
```bash
git clone https://github.com/sahasramuske/PROMPTWARS.git
cd PROMPTWARS
gcloud run deploy careeros \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars GEMINI_MODEL=gemini-3.5-flash-lite,GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

## 3-Minute Demo Walkthrough

1. **Landing (`/`):** Showcase the 8-stage ecosystem animations and either click **Explore Live Demo** or jump into **01 Discover**.
2. **Discover (`/discover`):** Step through the 4-stage `Stepper` wizard and click **Generate Career Matches & Roadmap** to see explainable match percentages and skill gaps.
3. **Dashboard (`/dashboard`):** Highlight the **Career Readiness Radar**, `CountUp` progress metrics, and **Your Next Best Move** (`StarBorder`) CTA; press `Ctrl+K` / `Cmd+K` to show the Command Palette.
4. **Roadmap & Learn (`/roadmap`, `/learn`):** Check off a phase task (`StatusMark`), swipe-delete a personal study goal (`SwipeRow`), and complete a gap-targeted course.
5. **Build, Opportunities, Identity & Jobs (`/projects`, `/opportunities`, `/identity`, `/jobs`):** Track project milestones, generate AI profile copy, preview the print-ready resume, and inspect explainable job compatibility.
6. **AI Career Agent (`/agent`):** Type `/internship-check` or `@Profile @Projects` inside `PromptBar` and switch depth to **Deep Dive** to showcase `ThoughtLine` reasoning and profile-grounded guidance.
