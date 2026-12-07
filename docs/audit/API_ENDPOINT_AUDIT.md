# API Endpoint Audit Registry

**Reviewers:** Backend Engineer, API Integration Engineer, Security Engineer  

| API Endpoint | Method | Auth / RBAC | Frontend Caller | Status | Test |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/health` | `GET` | Public | `apps/web/src/app/page.tsx` | **Verified** | `apps/api/src/app.test.ts` (200 OK) |
| `/ready` | `GET` | Public | Infra / Docker probes | **Verified** (checks Mongo + Redis) | Code-inspected |
| `/api/v1/auth/register` | `POST` | Public (Zod + rate limit) | `apps/web/src/app/register/page.tsx` | **Verified** | `apps/api/src/app.test.ts` (400 validation) |
| `/api/v1/auth/login` | `POST` | Public (Zod + rate limit) | `apps/web/src/app/login/page.tsx` | **Verified** | Code-inspected |
| `/api/v1/auth/me` | `GET` | `requireAuth` | `apps/web/src/app/login/page.tsx` | **Verified** | Code-inspected |
| `/api/v1/auth/preferences` | `PATCH` | `requireAuth` | Mode toggle (API ready) | **Verified** | Code-inspected |
| `/api/v1/workspaces` | `GET`, `POST` | `requireAuth` | `useAuthStore` / `workspace` | **Verified** | `apps/api/src/app.test.ts` (401 unauth) |
| `/api/v1/workspaces/:workspaceId/projects` | `GET`, `POST` | `requireAuth` + `requireWorkspaceRole` | `apps/web/src/app/workspace/page.tsx` | **Verified** | RBAC unit test (`app.test.ts`) |
| `/api/v1/copilot/chat` | `POST` | `requireAuth` + Zod | `apps/web/src/app/copilot/page.tsx` | **Verified** | `apps/api/src/app.test.ts` (401 + 200) |
