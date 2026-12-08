<div align="center">
  <img src="./apps/web/public/brand/logo-dark.svg" alt="ShipShape Logo" width="240" />
  <h3>Understand. Test. Optimize. Ship with Confidence.</h3>
  <p>
    Enterprise-grade <strong>Software Quality, QA Automation, DevOps, Security &amp; System Design Intelligence Platform</strong> built with a TypeScript-first monorepo.
  </p>

  <p>
    <a href="https://github.com/Arun-SoftwareDeveloper/ShipShafe/actions/workflows/ci.yml">
      <img src="https://github.com/Arun-SoftwareDeveloper/ShipShafe/actions/workflows/ci.yml/badge.svg" alt="ShipShape CI" />
    </a>
    <a href="https://github.com/Arun-SoftwareDeveloper/ShipShafe/actions/workflows/deploy.yml">
      <img src="https://github.com/Arun-SoftwareDeveloper/ShipShafe/actions/workflows/deploy.yml/badge.svg" alt="ShipShape CI/CD & Docker" />
    </a>
    <img src="https://img.shields.io/badge/Node.js-20.19.0-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 20.19.0" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
    <img src="https://img.shields.io/badge/Next.js-15.5-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/Express-5.0-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/MongoDB-7.0-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB 7" />
    <img src="https://img.shields.io/badge/Redis%20%2B%20BullMQ-7.4-DC382D?style=flat-square&logo=redis&logoColor=white" alt="Redis + BullMQ" />
    <img src="https://img.shields.io/badge/Vitest%20%26%20Supertest-24%2F24%20Passing-10B981?style=flat-square&logo=vitest&logoColor=white" alt="24/24 Tests Passing" />
  </p>
</div>

<p align="center">
  <img src="./apps/web/public/illustrations/product-cover.jpg" alt="ShipShape Engineering Quality Control Center" width="100%" />
</p>

---

## Why ShipShape?

AI coding assistants have accelerated code generation, but downstream verification—unit/integration tests, API contracts, accessibility compliance, performance benchmarking, security checks, and release approvals—remains fragmented across a dozen disconnected tools.

**ShipShape** unifies the full verification lifecycle into one **Engineering Quality Control Center** with two strict engineering guarantees:
1. **Truth in Telemetry:** Every metric and report carries explicit provenance (`Measured`, `Demo Fixture (Simulated)`, or `Analytical Estimate`). Unconfigured AI returns `503 AI_NOT_CONFIGURED` instead of silent mock output.
2. **Dual Experience Modes:** Switch seamlessly between **Beginner Mode** (plain-English guidance) and **Engineering Mode** (raw logs, selectors, p95/p99 latency, and config diffs).

---

## 5-Minute Recruiter & Evaluator Tour

| Step | Route | What It Demonstrates |
| :--- | :--- | :--- |
| **1. Command Center** | `/` | Live `/health` control-plane probe, CI/CD pipeline stage visualizer, Quality Gate panel, and filterable test results. |
| **2. Interactive Onboarding** | `/onboarding` | 9-step beginner-friendly walkthrough from project creation to release gate approval. |
| **3. Guided Recruiter Demo** | `/demo` & `/highlights` | Structured 8-step evaluation tour and full-stack architectural highlights. |
| **4. Repository Intelligence** | `/repositories` | Read-only static analyzer (`@shipshape/repo-analyzer`) detecting frameworks, Express routes, Mongoose models, and tech debt. |
| **5. QA & Accessibility Labs** | `/qa` & `/accessibility` | Test strategy generator (`@shipshape/test-engine`), SSRF-safe API probing, and WCAG 2.2 AA findings. |
| **6. Performance & System Design** | `/performance` & `/system-design` | Authorization-gated `k6` scenarios and 4-layer capacity, latency, architecture comparison & USD/INR estimator. |
| **7. DevOps, Security & Gate** | `/devops`, `/security`, `/releases` | Docker/K8s/CI validation, secret-redacted findings, and consolidated `Pass` / `Blocked` release gate. |
| **8. Notifications & Email Engine** | `/notifications` & `/admin/email` | Event-driven in-app alerts + Nodemailer SMTP delivery monitoring (`@shipshape/email-engine`). |
| **9. Real App Showcase** | `/showcase` | Real Playwright-captured screenshots of the running application. |

---

## Application Screenshots

<table>
  <tr>
    <td width="50%">
      <strong>Project Overview &amp; Quality Gate</strong><br/>
      <img src="./apps/web/public/screenshots/overview.png" alt="ShipShape Overview" />
    </td>
    <td width="50%">
      <strong>QA Automation Center</strong><br/>
      <img src="./apps/web/public/screenshots/qa.png" alt="ShipShape QA Automation" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>System Design Studio</strong><br/>
      <img src="./apps/web/public/screenshots/system-design.png" alt="ShipShape System Design Studio" />
    </td>
    <td width="50%">
      <strong>Release Quality Gate</strong><br/>
      <img src="./apps/web/public/screenshots/releases.png" alt="ShipShape Release Quality Gate" />
    </td>
  </tr>
</table>

---

## System Architecture

<p align="center">
  <img src="./apps/web/public/diagrams/source-to-gate.svg" alt="Source Code to Release Quality Gate Pipeline" width="100%" />
</p>

```mermaid
flowchart LR
  Web["Next.js 15 Web UI (:3000)"] -->|REST + JWT + X-Request-Id| API["Express 5 Control Plane (:4000)"]
  API --> Mongo["MongoDB 7 (27 Collections)"]
  API --> Redis["Redis 7 + BullMQ Queues"]
  Redis --> Worker["Isolated BullMQ Workers (Repo / QA / Email)"]
  API --> AI["@shipshape/ai-engine (Provider-Independent)"]
  Worker --> SMTP["@shipshape/email-engine (Nodemailer SMTP)"]
```

```text
shipshape/
  apps/
    web/          # Next.js 15 App Router, React 19, Tailwind CSS v4, TanStack Query, Zustand
    api/          # Express 5 REST API, Mongoose, JWT Auth, RBAC, Rate Limiting, X-Request-Id
    worker/       # Isolated BullMQ workers (repo analysis, QA execution, transactional email)
    scheduler/    # Recurring BullMQ schedules
  packages/
    shared-types/ # Canonical domain types, RBAC roles, DataOrigin, queue names
    config/       # Zod env loader (blocks dev secrets in prod), AES-256-GCM, secret redaction
    validation/   # Zod schemas & SSRF protection (blocks private & cloud metadata IPs)
    ai-engine/    # Provider-independent LLM client with prompt-injection delimiters
    email-engine/ # Nodemailer SMTP, HTML escaping, CRLF header sanitization, idempotency
    repo-analyzer/# Read-only static AST/route/model/tech-debt repository inspector
    test-engine/  # Automated test strategy generator & SSRF-safe HTTP/header probe
  infrastructure/
    docker/       # Multi-stage Alpine Dockerfiles (api, worker, web)
    compose/      # Free local MongoDB 7 + Redis 7 + full-stack Compose files
    kubernetes/   # Local/EKS-ready Namespace, ConfigMap, Deployments, Services & HPA
  docs/           # PRD, Architecture, Threat Model, Design System, Audit Reports & 7 PDFs
```

---

## Security & Engineering Highlights

- **Server-Side RBAC & Tenant Isolation:** Roles (`Owner`, `Admin`, `Developer`, `QA Engineer`, `DevOps Engineer`, `Viewer`) enforced on every `/api/v1/workspaces/:workspaceId/*` route.
- **SSRF & Secret Protection:** Blocks RFC1918/link-local/metadata IPs (`169.254.169.254`), encrypts integration tokens with `AES-256-GCM`, and redacts tokens (`ghp_***`, `sk-***`, `Bearer`) from logs.
- **Verified Self-Testing:** 24/24 unit & API integration tests passing across `@shipshape/api` (8), `@shipshape/ai-engine` (3), `@shipshape/config` (3), `@shipshape/email-engine` (3), `@shipshape/repo-analyzer` (1), `@shipshape/test-engine` (2), and `@shipshape/validation` (4).

---

## Quick Start

```bash
# 1. Install dependencies & build shared packages
npm install
npm run build:packages

# 2. Start MongoDB & Redis
docker compose -f infrastructure/compose/docker-compose.yml up -d mongodb redis

# 3. Configure environment
cp .env.example .env

# 4. Run tests & start development servers
npm test
npm run dev:api
npm run dev:worker
npm run dev:web
```

- **Web UI:** `http://localhost:3000`
- **API Health:** `http://localhost:4000/health`

---

## Recruiter-Ready PDF Guides & Audit Reports

| Guide | Link |
| :--- | :--- |
| **01 — Product Overview** | [01-Product-Overview.pdf](./docs/pdfs/01-Product-Overview.pdf) |
| **02 — First-Time User Guide** | [02-First-Time-User-Guide.pdf](./docs/pdfs/02-First-Time-User-Guide.pdf) |
| **03 — Complete Feature Guide** | [03-Complete-Feature-Guide.pdf](./docs/pdfs/03-Complete-Feature-Guide.pdf) |
| **04 — QA & Testing Workflow Guide** | [04-QA-and-Testing-Workflow-Guide.pdf](./docs/pdfs/04-QA-and-Testing-Workflow-Guide.pdf) |
| **05 — Accessibility & Performance Guide** | [05-Accessibility-and-Performance-Guide.pdf](./docs/pdfs/05-Accessibility-and-Performance-Guide.pdf) |
| **06 — System Architecture Guide** | [06-System-Architecture-Guide.pdf](./docs/pdfs/06-System-Architecture-Guide.pdf) |
| **07 — Recruiter Demo Guide** | [07-Recruiter-Demo-Guide.pdf](./docs/pdfs/07-Recruiter-Demo-Guide.pdf) |
| **Audit & Release Readiness** | [FINAL_RELEASE_READINESS.md](./docs/audit/FINAL_RELEASE_READINESS.md) |
