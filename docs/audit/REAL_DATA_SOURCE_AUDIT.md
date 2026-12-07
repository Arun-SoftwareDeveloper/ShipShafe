# Real Data Source & Mock Removal Audit

## 1. Centralized API Client (`apps/web/src/lib/apiClient.ts`)
- Consolidated scattered `fetch()` calls across `/login`, `/register`, `/workspace`, and `/copilot` into `apiRequest<T>()`.
- Enforces 15s `AbortController` timeouts, `Authorization: Bearer` header injection, `401` session expiration handling, and consistent `ApiClientError` messages.

## 2. Elimination of Silent Mock AI & Default Production Secrets
- **`packages/ai-engine/src/index.ts`:** Removed the simulated AI fallback response; when `AI_PROVIDER=mock` or `AI_API_KEY` is missing, `askCopilot()` throws `AINotConfiguredError` and `POST /api/v1/copilot/chat` returns `503 AI_NOT_CONFIGURED`.
- **`packages/config/src/index.ts`:** `loadConfig()` now blocks `NODE_ENV=production` startup if `JWT_SECRET` or `ENCRYPTION_KEY` still uses development defaults.

## 3. Data Provenance Matrix
| Screen / Module | Data Source | Unauthenticated / Offline Behavior |
| :--- | :--- | :--- |
| Project Overview (`/`) | Live `GET /health` probe | Shows API Offline state; pipeline/test cards explicitly badged |
| Workspaces (`/workspace`) | Live `GET`/`POST /api/v1/workspaces/:id/projects` | Shows Sign In prompt; never fabricates project records |
| Engineering Copilot (`/copilot`) | Live `POST /api/v1/copilot/chat` | Returns `503 AI_NOT_CONFIGURED` until `AI_PROVIDER` + `AI_API_KEY` are set |
| System Design (`/system-design`) | Interactive capacity formulas | Explicitly badged `Analytical Estimate (Not Production Telemetry)` |
| Demo / Onboarding / QA Fixtures | Explicit demo fixtures | Strictly badged `Demo Fixture (Simulated)` |
