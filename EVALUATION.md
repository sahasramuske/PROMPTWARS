# CareerOS — Evaluation Traceability & Engineering Evidence

This document maps CareerOS directly to the **AI-Powered Career OS: From career confusion to career clarity** challenge and the 6 engineering evaluation pillars.

## Challenge Requirements & Connected Evidence

| Challenge Requirement | Implementation | Automated Verification |
|---|---|---|
| Assess academics, interests, work style, skills & aspirations | 4-step `Stepper` wizard & explainable career matching in [`frontend/src/pages/DiscoverPage.tsx`](frontend/src/pages/DiscoverPage.tsx) and [`frontend/src/components/discover/CareerMatchGrid.tsx`](frontend/src/components/discover/CareerMatchGrid.tsx) | [`frontend/src/services/intelligenceEngine.test.ts`](frontend/src/services/intelligenceEngine.test.ts), [`frontend/src/utils/skillMatching.test.ts`](frontend/src/utils/skillMatching.test.ts) |
| Generate personalized weekly/monthly roadmaps | Calibrated phases, task completion, `StatusMark` progress & swipeable `SwipeRow` goals in [`frontend/src/pages/RoadmapPage.tsx`](frontend/src/pages/RoadmapPage.tsx) | Roadmap generation & hour-calibration assertions in [`frontend/src/services/intelligenceEngine.test.ts`](frontend/src/services/intelligenceEngine.test.ts) |
| Recommend skill-gap courses, projects & opportunities | Gap-filtered courses ([`LearnPage.tsx`](frontend/src/pages/LearnPage.tsx)), portfolio builds ([`ProjectsPage.tsx`](frontend/src/pages/ProjectsPage.tsx)), sample events ([`OpportunitiesPage.tsx`](frontend/src/pages/OpportunitiesPage.tsx)) | Effective skill aggregation tests across profile, completed courses & builds |
| Present professional identity & match roles explainably | ATS scanner, grounded AI optimizer, print resume ([`IdentityPage.tsx`](frontend/src/pages/IdentityPage.tsx)) & job compatibility ([`JobsPage.tsx`](frontend/src/pages/JobsPage.tsx)) | [`backend/tests/fallbackAiService.test.js`](backend/tests/fallbackAiService.test.js), [`frontend/src/utils/exportCareerReport.test.ts`](frontend/src/utils/exportCareerReport.test.ts) |
| Provide a central, context-aware AI Career Agent | Gemini AI + rule-based fallback (`ThoughtLine` + `PromptBar`) in [`AgentPage.tsx`](frontend/src/pages/AgentPage.tsx) and [`backend/src/services/geminiService.js`](backend/src/services/geminiService.js) | [`backend/tests/apiSecurity.test.js`](backend/tests/apiSecurity.test.js) |
| Track unified readiness & export actionable plan | Readiness Radar, `Next Best Move` & `.md` report export in [`DashboardPage.tsx`](frontend/src/pages/DashboardPage.tsx) | [`frontend/src/pages/careerFlows.test.tsx`](frontend/src/pages/careerFlows.test.tsx), [`frontend/src/services/storageService.test.ts`](frontend/src/services/storageService.test.ts) |

## Quality, Security, Efficiency & Accessibility Checklist

- **Code Quality:** Modular UI/domain layout, strict TypeScript (`tsc -b`), ESLint zero-warnings gate (`npm run lint`), `<ErrorBoundary>` fault isolation ([`ErrorBoundary.tsx`](frontend/src/components/ui/ErrorBoundary.tsx)), clean `404` route handling ([`NotFoundPage.tsx`](frontend/src/pages/NotFoundPage.tsx)).
- **Security:** `x-powered-by` disabled, `trust proxy`, CSP / `X-Frame-Options: DENY` / `nosniff` / `Referrer-Policy` / `Permissions-Policy`, rate limiting (`429`), CORS origin allowlisting, schema validation ([`aiSchemas.js`](backend/src/validators/aiSchemas.js)), non-root Docker image ([`Dockerfile`](Dockerfile)).
- **Efficiency:** Route-level `React.lazy` code-splitting, Vite vendor `manualChunks`, immutable asset caching, `30s` AI timeout + deterministic fallback.
- **Accessibility:** Semantic landmarks, skip-to-content link, `aria-live="polite"` notifications, explicit `<label htmlFor>`, `role="progressbar"` / `role="dialog"` / `role="tablist"`, `:focus-visible`, `prefers-reduced-motion`.
