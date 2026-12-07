# ShipShape — Active Sprint Backlog

## Sprint 0 — Product Discovery & Architecture
- [x] Inspect workspace and toolchain (`Node v20.19.0`, `npm 10.8.2`, `Git 2.40.1`, `Docker 29.9.3`)
- [x] Market research & competitive positioning (`docs/market-research.md`)
- [x] User personas (`docs/user-personas.md`)
- [x] Product Requirements Document (`docs/product-requirements.md`)
- [x] Master feature backlog (`docs/feature-backlog.md`)
- [x] System architecture & ADRs (`docs/system-architecture.md`, `docs/architecture-decisions.md`)
- [x] Database design (`docs/database-design.md`)
- [x] Security threat model (`docs/security-threat-model.md`)
- [x] API specification (`docs/api-specification.md`)
- [x] Testing, DevOps, Deployment & Env docs (`docs/testing-strategy.md`, `docs/devops-strategy.md`, `docs/deployment-guide.md`, `docs/environment-variables.md`)
- [x] Agile & QA tracking docs (`docs/agile/*`, `docs/qa/*`)

## Sprint 1 — Foundation (Done)
- [x] Root monorepo `package.json` with npm workspaces + `tsconfig.base.json` + `.env.example` + `README.md`
- [x] `packages/shared-types` (domain types, RBAC roles, job payloads, API response envelopes)
- [x] `packages/validation` (Zod schemas for auth, workspaces, projects, execution requests, URL SSRF validation)
- [x] `packages/config` (typed environment config loader, AES-256-GCM encryption, secret redaction)
- [x] `apps/api` (Express 5 + Mongoose + JWT Auth + RBAC + Workspace isolation + Health/Ready + Vitest/Supertest suite)
- [x] `apps/worker` & `apps/scheduler` (BullMQ worker runtime with concurrency, error logging, graceful shutdown)
- [x] `apps/web` (Next.js App Router + Tailwind + Lucide + Beginner/Engineering mode + Theme toggle + Navigation)
- [x] `infrastructure/compose/docker-compose.yml` + `.github/workflows/ci.yml`
- [x] Verified build, typecheck, and unit/integration tests pass (11/11 tests)
