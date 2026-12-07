# ShipShape — Master Feature Backlog

**Document Owner:** Product Manager, Scrum Master  
**Statuses:** `Backlog` | `To Do` | `In Progress` | `In Review` | `QA` | `Blocked` | `Done`

| Epic | ID | Story / Deliverable | Priority | Target Sprint | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Discovery** | SS-001 | Market research, personas, PRD, architecture, DB design, threat model, agile docs | P0 | Sprint 0 | In Progress |
| **Foundation** | SS-002 | Monorepo (`apps/web`, `apps/api`, `apps/worker`, `apps/scheduler`, `packages/*`) | P0 | Sprint 1 | To Do |
| **Foundation** | SS-003 | Shared TypeScript types, Zod validation schemas, and config loader | P0 | Sprint 1 | To Do |
| **Foundation** | SS-004 | Express 5 API server with health/ready endpoints, error handler, rate limits, CORS, Helmet | P0 | Sprint 1 | To Do |
| **Foundation** | SS-005 | MongoDB/Mongoose connection, core models, indexes, and workspace isolation middleware | P0 | Sprint 1 | To Do |
| **Foundation** | SS-006 | Redis + BullMQ queue topology, worker runtime, retry/DLQ/timeout handling | P0 | Sprint 1 | To Do |
| **Foundation** | SS-007 | JWT Auth (register, login, refresh/me, RBAC) + encrypted secrets utility | P0 | Sprint 1 | To Do |
| **Foundation** | SS-008 | Next.js App Router shell, Beginner/Engineering mode toggle, Light/Dark theme, full navigation | P0 | Sprint 1 | To Do |
| **Foundation** | SS-009 | Docker Compose (MongoDB, Redis, API, Worker, Web) + GitHub Actions CI pipeline | P0 | Sprint 1 | To Do |
| **Repo Intel** | SS-010 | Repository connector (public GitHub + local workspace fixture), tree & metadata inspector | P0 | Sprint 2 | Backlog |
| **Repo Intel** | SS-011 | Tech stack, API route, DB integration, dependency & complexity analyzer + Mermaid/SVG graph | P0 | Sprint 2 | Backlog |
| **QA Auto** | SS-012 | AI Test Strategy Generator with editable/approvable test case table | P0 | Sprint 3 | Backlog |
| **QA Auto** | SS-013 | Unit, API, and Database test execution runners via BullMQ workers | P0 | Sprint 3 | Backlog |
| **QA Auto** | SS-014 | Playwright E2E runner + screenshot artifact capture | P0 | Sprint 3 | Backlog |
| **A11y/Visual** | SS-015 | axe-core WCAG 2.2 A/AA runner, keyboard/focus audit, and visual regression diffing | P1 | Sprint 4 | Backlog |
| **Perf Lab** | SS-016 | k6 scenario builder, SSRF-safe target policy, p50/p90/p95/p99 & RPS dashboard | P1 | Sprint 5 | Backlog |
| **Sys Design** | SS-017 | System Design Studio: Capacity, Scalability, DB, Distributed, Resilience, Cost & Simulator | P1 | Sprint 6 | Backlog |
| **DevOps** | SS-018 | Dockerfile/Compose, GitHub Actions builder, K8s manifest & Terraform static analyzers | P1 | Sprint 7 | Backlog |
| **Sec & Obs** | SS-019 | Security Center (npm audit, secret scan, headers/CORS) + OpenTelemetry/Logs/Traces/Incidents | P1 | Sprint 8 | Backlog |
| **AI & Fixes** | SS-020 | Provider-independent AI Copilot + Root Cause Analysis + Fix & Verification Center | P1 | Sprint 9 | Backlog |
| **Release** | SS-021 | Release Quality Gate engine, exception audit trail, and Management/Sprint boards | P1 | Sprint 10 | Backlog |
| **Demo & Prod** | SS-022 | Recruiter-friendly vulnerable/degraded demo app + full walkthrough + production hardening | P0 | Sprint 11 | Backlog |
