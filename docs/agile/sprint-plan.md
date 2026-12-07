# ShipShape — Agile Sprint Plan

**Document Owner:** Scrum Master, Chief Product Officer  
**Cadence:** 2-Week Sprints (Sprint 0 through Sprint 11)  

| Sprint | Focus | Key Exit Criteria |
| :--- | :--- | :--- |
| **Sprint 0** | Product Discovery & Architecture | PRD, market research, personas, system architecture, DB schema, threat model, ADRs, backlog |
| **Sprint 1** | Foundation | Working monorepo, Next.js UI shell, Express 5 API, MongoDB, Redis/BullMQ worker, Auth/RBAC, Docker Compose, CI, passing foundation tests |
| **Sprint 2** | Repository Intelligence | Repo connection, AST/config inspection, tech/API/DB discovery, architecture & dependency diagrams |
| **Sprint 3** | QA Automation | Test strategy generator, Unit/API/DB/Playwright runners in isolated workers, execution history |
| **Sprint 4** | Accessibility & Visual QA | axe-core WCAG 2.2 checks, keyboard/focus validation, baseline vs. current screenshot diffing |
| **Sprint 5** | Performance Engineering | k6 scenario builder, safe target policy, p50/p90/p95/p99 latency & RPS charts |
| **Sprint 6** | System Design Studio | Interactive architecture canvas, capacity/scalability/resilience calculators, scenario simulator |
| **Sprint 7** | DevOps Command Center | Dockerfile/Compose, K8s, Terraform analyzers, GitHub Actions builder, deployment tracker |
| **Sprint 8** | Security & Observability | Secret/dependency/header scanning, OpenTelemetry logs/metrics/traces, incident timelines |
| **Sprint 9** | AI Engineering | Provider-independent AI Copilot, evidence-cited RCA, patch generation, verification reruns |
| **Sprint 10** | Release Management | Release Quality Gate (`Pass`/`Warn`/`Blocked`), exception audit logs, Sprint/Issue boards |
| **Sprint 11** | Production Readiness | Recruiter demo app with controlled failures, security review, perf check, full docs |
