# ShipShape

> **Understand. Test. Optimize. Ship with Confidence.**

ShipShape is an enterprise-grade Software Engineering Quality, QA Automation, DevOps, Security, Observability, and System Design Intelligence Platform.

## Architecture

- `apps/web` — Next.js App Router frontend (Beginner Mode & Engineering Mode, Light/Dark themes)
- `apps/api` — Express 5 REST API, JWT Auth, RBAC, Workspace Isolation, Policy Engine
- `apps/worker` — Isolated BullMQ worker plane for repo analysis, QA, k6, Playwright, and security scans
- `apps/scheduler` — Recurring checks and retention jobs
- `packages/*` — Shared TypeScript types, Zod validation, config, and domain engines
- `docs/*` — Full Sprint 0–11 product, architecture, database, threat model, and QA documentation

## Quick Start

```bash
npm install
npm run build:packages
npm test
```

See [docs/deployment-guide.md](./docs/deployment-guide.md) for Docker Compose and local development setup.
