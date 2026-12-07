# ShipShape — System Architecture

**Document Owner:** Chief Technology Officer, Software Architect  
**Version:** 1.0 (Sprint 0)  

---

## 1. Architectural Overview

ShipShape uses a **modular TypeScript monorepo** separating the control-plane web application, the REST API server, asynchronous execution workers, and a recurring job scheduler.

```
+-------------------------------------------------------------------+
|                        Client Layer (apps/web)                    |
|  Next.js App Router + React + Tailwind + TanStack Query + Zustand |
|          Beginner Mode / Engineering Mode | Light / Dark          |
+---------------------------------+---------------------------------+
                                  | HTTPS / REST (Zod validated)
                                  v
+-------------------------------------------------------------------+
|                      API Control Plane (apps/api)                 |
|  Express 5 | JWT Auth + RBAC | Workspace Isolation | Policy Engine|
|  Rate Limiter | SSRF Guard | Audit Logger | Health / Metrics      |
+----------------+----------------------------------+---------------+
                 |                                  |
                 v                                  v
+---------------------------------+  +------------------------------+
|     MongoDB (Mongoose 9)        |  |   Redis + BullMQ Queues      |
|  27 Domain Collections + Indexes|  |  repo-analysis, qa-unit-api, |
+---------------------------------+  |  qa-browser, perf-k6, sec,   |
                                     |  ai-copilot, release-gate    |
                                     +--------------+---------------+
                                                    |
                                                    v
+-------------------------------------------------------------------+
|            Isolated Worker Plane (apps/worker & scheduler)        |
|  Repo Analyzer | Vitest/API Runner | Playwright + axe-core | k6   |
|  Security Scanner | DevOps Analyzer | Artifact Storage (Local/S3) |
+-------------------------------------------------------------------+
```

---

## 2. Monorepo Layout

```text
shipshape/
  apps/
    web/          # Next.js App Router frontend (Port 3000)
    api/          # Express 5 REST API & policy control plane (Port 4000)
    worker/       # Isolated BullMQ workers for tests, scans, repo analysis
    scheduler/    # Recurring checks, retention cleanup, health probes
  packages/
    shared-types/         # Canonical TypeScript interfaces, enums, RBAC roles
    validation/           # Zod schemas & SSRF URL validators
    config/               # Typed environment configuration
    test-engine/          # Unit, integration, API & DB test runner adapters
    browser-engine/       # Playwright E2E & visual regression engine
    accessibility-engine/ # axe-core WCAG 2.2 A/AA & keyboard/focus checks
    performance-engine/   # k6 scenario generator & metric parser
    security-engine/      # Secret scan, npm audit, header/CORS & static checks
    architecture-engine/  # Capacity, scalability, resilience & cost models
    ai-engine/            # Provider-independent LLM client & prompt guardrails
    reporting-engine/     # Release quality gate & exportable reports
    observability/        # Structured logging, OpenTelemetry & metrics helpers
  infrastructure/
    docker/
    compose/
    github-actions/
    kubernetes/
    terraform/
  docs/
```

---

## 3. Key Execution & Isolation Boundaries

1. **No Untrusted Execution in `apps/api`:** `apps/api` only validates requests, enforces RBAC/workspace isolation, persists metadata, and enqueues BullMQ jobs.
2. **Execution Policy Engine:** Active actions (load tests against external targets, repo code execution, production deployments, PR creation) require explicit target allowlisting and human approval records.
3. **Artifact Offloading:** Screenshots, k6 summaries, and large execution logs are stored in artifact storage (local filesystem in dev, S3-compatible object storage in production) with references in MongoDB—never unbounded blobs in MongoDB documents.
4. **Queue Reliability:** Every BullMQ queue configures concurrency limits, job timeouts, exponential backoff retries, idempotency keys, and dead-letter handling.
