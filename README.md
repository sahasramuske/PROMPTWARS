<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:1d4ed8,100:6d28d9&height=175&section=header&text=CareerOS&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=AI-Powered%20Career%20Operating%20System&descAlignY=62&descSize=18" width="100%" alt="CareerOS — AI-Powered Career Operating System" />

<a href="https://careeros-375c.onrender.com/">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=20&duration=3000&pause=1000&color=60A5FA&center=true&vCenter=true&width=680&lines=From+Career+Confusion+to+Career+Clarity;Discover+%E2%86%92+Plan+%E2%86%92+Learn+%E2%86%92+Build+%E2%86%92+Participate+%E2%86%92+Present+%E2%86%92+Apply+%E2%86%92+Grow;Profile-Aware+Gemini+AI+%2B+Real-Time+Career+Readiness+Radar" alt="CareerOS — From Career Confusion to Career Clarity" />
</a>

<br />

[![Live App](https://img.shields.io/badge/Live%20Demo-careeros--375c.onrender.com-2563EB?style=for-the-badge&logo=render&logoColor=white)](https://careeros-375c.onrender.com/)
[![Tests](https://img.shields.io/badge/Tests-24%20Passing-10B981?style=for-the-badge&logo=vitest&logoColor=white)](#engineering-excellence--verification)
[![ESLint](https://img.shields.io/badge/ESLint-0%20Errors-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](#engineering-excellence--verification)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Google Gemini](https://img.shields.io/badge/Gemini-3.5%20Flash%20Lite-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Docker Ready](https://img.shields.io/badge/Cloud%20Run%20%2F%20Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](Dockerfile)

<p>
  <strong>An integrated, AI-powered career operating system connecting every stage of a student's journey — not an isolated quiz, static resume builder, or generic chatbot.</strong>
</p>

[Launch Live App](https://careeros-375c.onrender.com/) · [Explore Architecture](#system-architecture) · [API Reference](#api-endpoints) · [3-Minute Demo](#3-minute-demo-walkthrough)

</div>

---

## Why CareerOS? (Problem Statement Alignment)

Students navigating tech careers struggle with **fragmented tools**: a career quiz in one tab, generic roadmaps in another, scattered course lists, and an AI chat that knows nothing about their degree, existing skills, or portfolio builds.

**CareerOS** eliminates that fragmentation by unifying **8 interconnected modules** around one shared [`StudentContext`](frontend/src/context/StudentContext.tsx) and [`intelligenceEngine`](frontend/src/services/intelligenceEngine.ts):

```text
Discover → Plan → Learn → Build → Participate → Present → Apply → Grow
```

Every action immediately recalculates the student's **Career Readiness Radar**, updates **"Your Next Best Move"**, refreshes **Explainable Internship Compatibility**, and feeds live structured context to the **AI Career Agent**.

```mermaid
flowchart LR
  C["Shared StudentContext + intelligenceEngine"] --> M1["01 Discover<br/>4-Step Stepper Wizard"]
  C --> M2["02 Plan<br/>Roadmap + StatusMark + SwipeRow"]
  C --> M3["03 Learn<br/>Skill-Gap Curated Courses"]
  C --> M4["04 Build<br/>Project Blueprints & Showcase"]
  C --> M5["05 Participate<br/>Hackathons & Programs"]
  C --> M6["06 Present<br/>AI Identity + Print Resume"]
  C --> M7["07 Apply<br/>Explainable Job Compatibility"]
  C --> M8["08 Grow<br/>Gemini AI Career Agent"]
  M1 -->|Career Match & Gaps| M2
  M3 -->|Completed Skills| M7
  M4 -->|Shipped Projects| M6
  M8 <-->|ThoughtLine + PromptBar Context| C
```

---

## All 8 Connected Modules + Command Center

| Module | Route | Capabilities & Cross-Module Intelligence |
|---|---|---|
| **Landing Experience** | `/` | Interactive showcase of the 8-stage CareerOS pipeline with 1-click **Explore Live Demo (Aarav Sharma)** or fresh onboarding. |
| **Central Dashboard** | `/dashboard` | Real-time **Career Readiness Radar** (`Recharts`), animated `CountUp` KPIs, 8-stage completion tracker, study streak logger, **Export Clarity Report (.md)**, and **`Your Next Best Move`** (`StarBorder` CTA). |
| **01 — Discover** | `/discover` | 4-step animated **Stepper** assessment (`Academics` → `Interests` → `Skills & Goals` → `Review`) matching across 10 career paths with possessed vs. missing skills. |
| **02 — Roadmap** | `/roadmap` | Adaptive **Monthly Phases** (`StatusMark` progress rings) & **Weekly View** calibrated to weekly hours, plus swipeable **Personal Study Goals** (`SwipeRow`). |
| **03 — Learn & Upskill** | `/learn` | Curated free & paid courses mapped directly to missing skills; completing a course raises coverage across Dashboard & Jobs. |
| **04 — Build & Showcase** | `/projects` | Difficulty-tiered project blueprints, milestone tracking, custom build modal, and portfolio gallery synced to Resume & AI Agent. |
| **05 — Opportunities** | `/opportunities` | Filterable hackathons, coding competitions, OSS programs, and workshops with bookmarking and transparent **Sample / Demo** labels. |
| **06 — Identity** | `/identity` | Editable profile, **AI Identity Optimizer** (grounded strictly in real saved skills & builds), and print-ready **Resume Preview** (`Print / Save PDF`). |
| **07 — Internships & Jobs** | `/jobs` | Sample internships & entry-level roles ranked by **Explainable Compatibility** (matched skills, missing skills, actionable improvement steps). |
| **08 — AI Career Agent** | `/agent` | Profile-aware AI mentor powered by **Google Gemini** (`gemini-3.5-flash-lite` + model/region fallback) with `ThoughtLine` reasoning traces and `PromptBar` commands. |

---

## Purposeful Motion, Animations & Interactive UX

Every animation in CareerOS supports user comprehension and obeys `prefers-reduced-motion`:

- **Atmospheric Landing & Navigation:** `AuroraBackground`, `LightRays`, `LaserFlow`, `BlurText`, `ShinyText`, `CardNav`, `MagicBento`, and `GlassIcons` on [`LandingPage.tsx`](frontend/src/pages/LandingPage.tsx).
- **Dashboard & Command Center:** `SpotlightCard`, `StarBorder`, `CountUp`, `AnimatedList`, and `ReadinessRing` on [`DashboardPage.tsx`](frontend/src/pages/DashboardPage.tsx).
- **Guided Discovery & Execution:** `Stepper` 4-step wizard ([`DiscoverPage.tsx`](frontend/src/pages/DiscoverPage.tsx)), `StatusMark` phase rings + `SwipeRow` swipe-to-delete goals ([`RoadmapPage.tsx`](frontend/src/pages/RoadmapPage.tsx)).
- **AI Command Surface:** `ThoughtLine` live streaming trace + elapsed timer, and `PromptBar` featuring `@Profile` / `@Roadmap` / `@Projects` / `@Resume` mentions, `/next-skill` / `/internship-check` / `/mock-interview` / `/resume-audit` slash commands, `Concise`/`Balanced`/`Deep Dive` effort slider, and `AbortController` stop support ([`AgentPage.tsx`](frontend/src/pages/AgentPage.tsx)).
- **Workspace Shell Controls:** `BranchedMenu` collapsible tree sidebar, `Ctrl+K` / `Cmd+K` [`CommandPalette`](frontend/src/components/ui/CommandPalette.tsx), and `HoldButton` hold-to-confirm reset safety ([`AppLayout.tsx`](frontend/src/layouts/AppLayout.tsx)).

---

## Engineering Excellence & Verification

| Evaluation Pillar | How CareerOS Delivers | Source Reference |
|---|---|---|
| **Code Quality** | Modular architecture (`app.js`, `controllers/`, `middleware/`, `services/`, decomposed UI modules in `components/identity/`, `components/discover/`, `components/projects/`), strict TypeScript, `<ErrorBoundary>` fault isolation, Prettier config, and `eslint src --max-warnings=0` (`0` errors). | [`backend/src/app.js`](backend/src/app.js), [`frontend/src/components/ui/ErrorBoundary.tsx`](frontend/src/components/ui/ErrorBoundary.tsx) |
| **Security** | `x-powered-by` disabled, `trust proxy`, CSP / `X-Frame-Options: DENY` / `nosniff` / `Referrer-Policy` / `Permissions-Policy`, per-IP rate limiting (`429` + `Retry-After`), `256 KB` payload cap, strict payload & history sanitization, prompt-injection grounding, non-root Docker user. | [`backend/src/middleware/security.js`](backend/src/middleware/security.js), [`backend/src/controllers/aiController.js`](backend/src/controllers/aiController.js) |
| **Efficiency** | All 10 routes lazy-loaded via `React.lazy` + `<Suspense>`, Vite `manualChunks` (`react-vendor`, `charts-vendor`, `motion-vendor`, `icons-vendor`), immutable `1y` static asset caching, `30s` AI timeout + instant fallback, graceful `SIGTERM` shutdown. | [`frontend/src/App.tsx`](frontend/src/App.tsx), [`frontend/vite.config.ts`](frontend/vite.config.ts) |
| **Testing** | **24 automated tests passing:** `9` backend HTTP integration, CORS, security header, validation & rate-limit tests (`node --test`) + `15` frontend unit, persistence, error-boundary & React Testing Library accessibility tests (`vitest`). | [`backend/tests/`](backend/tests/), [`frontend/src/components/ui/CoreUi.test.tsx`](frontend/src/components/ui/CoreUi.test.tsx) |
| **Accessibility** | Semantic landmarks (`<aside>`, `<header>`, `<main id="main-content">`), skip-to-content link, `aria-live="polite"` notifications, explicit `<label htmlFor>` associations, `role="progressbar"` / `role="dialog"` / `role="tablist"` semantics, `:focus-visible` keyboard outlines, and `prefers-reduced-motion` compliance. | [`frontend/src/layouts/AppLayout.tsx`](frontend/src/layouts/AppLayout.tsx), [`frontend/src/index.css`](frontend/src/index.css) |
| **Problem Alignment** | End-to-end connected student operating system with explainable scoring, no fabricated student achievements, and resilient AI + offline fallback. | [`frontend/src/services/intelligenceEngine.ts`](frontend/src/services/intelligenceEngine.ts) |

---

## API Endpoints

<details>
<summary><strong>Inspect REST API Routes & Security Behavior</strong></summary>

| Method | Endpoint | Purpose & Protections |
|---|---|---|
| `GET` | `/api/health` | Returns backend status, Gemini configuration status, active model, and timestamp. |
| `POST` | `/api/ai/chat` | Context-aware CareerOS mentor endpoint. Validates `message` (`1–4000` chars), sanitizes `history` (last 12 turns), validates plain-object `studentContext`, applies rate limiting, and fails over cleanly to `careeros-rule-engine`. |
| `POST` | `/api/ai/identity-suggestions` | Generates non-fabricated profile headlines, summary, and resume tips strictly from saved skills and projects in `studentContext`. |

</details>

---

## Local Setup, Testing & Deployment

### Local Development
```bash
# 1. Install root, backend & frontend dependencies
npm run install:all

# 2. (Optional) Configure backend/.env from backend/.env.example
#    Works seamlessly even without GEMINI_API_KEY via Contextual Fallback.

# 3. Start backend (http://localhost:5000) + frontend (http://localhost:5173)
npm run dev
```

### Verification Commands
```bash
# Run ESLint (0 warnings allowed) + all 24 backend & frontend tests
npm run lint
npm test

# Strict TypeScript check + production Vite build
npm run build

# Start unified production server (serves frontend/dist + /api)
npm start
```

<details>
<summary><strong>Container Deployment (Docker / Google Cloud Run / Render)</strong></summary>

CareerOS ships with a production multi-stage [`Dockerfile`](Dockerfile) that compiles the React SPA and serves both static assets and `/api/*` from one non-root Node 22 container on `$PORT` (`8080`).

```bash
# Google Cloud Run (single command from repo root)
gcloud run deploy careeros \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars GEMINI_MODEL=gemini-3.5-flash-lite,FRONTEND_ORIGIN=*,GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

</details>

---

## 3-Minute Demo Walkthrough

<details open>
<summary><strong>Step-by-Step Hackathon Presentation Flow</strong></summary>

1. **Landing (`/`)**: Showcase the 8-stage pipeline animations and click **Explore Live Demo** (or start fresh in **01 Discover**).
2. **01 Discover (`/discover`)**: Step through the 4-stage `Stepper` wizard and click **Generate Career Matches & Roadmap** to inspect explainable match scores and skill gaps.
3. **Dashboard (`/dashboard`)**: Highlight the **Career Readiness Radar**, `CountUp` KPIs, and **Your Next Best Move** (`StarBorder`); press `Ctrl+K` / `Cmd+K` to open the Command Palette.
4. **02 Roadmap & 03 Learn (`/roadmap`, `/learn`)**: Track phase progress (`StatusMark`), swipe-delete a personal study goal (`SwipeRow`), and complete a gap-targeted resource.
5. **04 Build, 05 Opportunities, 06 Identity & 07 Jobs (`/projects`, `/opportunities`, `/identity`, `/jobs`)**: Manage project milestones, run **AI Identity Optimizer**, preview the printable resume, and compare explainable job matches.
6. **08 AI Career Agent (`/agent`)**: Use `/internship-check` or `@Profile @Projects` inside `PromptBar`, toggle depth (`Concise` / `Balanced` / `Deep Dive`), and watch `ThoughtLine` stream context analysis in real time.

</details>

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:1d4ed8,100:6d28d9&height=90&section=footer" width="100%" alt="CareerOS Footer" />
</div>
