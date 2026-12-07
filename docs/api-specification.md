# ShipShape — REST API Specification (v1)

**Document Owner:** Backend Engineering Team  
**Base URL:** `/api/v1`  
**Envelope:** `{ success: boolean, data?: T, error?: { code: string, message: string, details?: unknown }, meta?: { page, limit, total } }`

---

## 1. System & Health
- `GET /health` — Liveness probe (`200 OK`, uptime, version)
- `GET /ready` — Readiness probe (checks MongoDB & Redis connectivity)

## 2. Authentication & Workspaces
- `POST /api/v1/auth/register` — Create user + default personal workspace
- `POST /api/v1/auth/login` — Issue JWT access token
- `GET /api/v1/auth/me` — Current user profile, workspaces & UX mode preference
- `PATCH /api/v1/auth/preferences` — Toggle `beginner` / `engineering` mode or theme
- `GET /api/v1/workspaces` — List user's workspaces
- `POST /api/v1/workspaces` — Create workspace
- `GET /api/v1/workspaces/:workspaceId/members` — List members & roles
- `POST /api/v1/workspaces/:workspaceId/members` — Invite/assign role (`Owner`/`Admin` only)

## 3. Projects & Repository Intelligence (M01)
- `GET /api/v1/workspaces/:workspaceId/projects` — List projects
- `POST /api/v1/workspaces/:workspaceId/projects` — Create project
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/repositories` — Connect repo (GitHub URL or local sample fixture)
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/repositories/:repoId/analyze` — Enqueue repo analysis job
- `GET /api/v1/workspaces/:workspaceId/projects/:projectId/analyses/latest` — Latest architecture, tech stack, routes & tech debt

## 4. QA, Performance, Security & Release Gate (M02–M12)
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/test-strategies/generate` — Generate editable test strategy
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/executions` — Enqueue Unit/API/DB/E2E/a11y/Visual run
- `GET /api/v1/workspaces/:workspaceId/projects/:projectId/executions` — Paginated execution history
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/executions/:executionId/cancel` — Cancel queued/running job
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/performance/runs` — Enqueue k6 scenario (policy-checked)
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/system-design/evaluate` — Evaluate capacity, resilience & cost model
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/devops/analyze` — Analyze Dockerfile, Compose, K8s, Terraform
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/security/scan` — Run dependency, secret & header checks
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/copilot/chat` — AI Engineering Copilot query
- `GET /api/v1/workspaces/:workspaceId/projects/:projectId/issues` — Issue lifecycle & fix verification
- `POST /api/v1/workspaces/:workspaceId/projects/:projectId/releases/evaluate` — Run Release Quality Gate
