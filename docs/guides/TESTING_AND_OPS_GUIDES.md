# Testing Workflows, Accessibility, Performance, DevOps & System Design Guides

## 1. Testing Workflows (`TESTING_WORKFLOWS.md`)
- **Unit & API:** Executed via `vitest` and `supertest` (`npm test`).
- **Browser & Visual:** Executed via isolated Playwright workers (`apps/worker`) with screenshot artifacts.

## 2. Accessibility Guide (`ACCESSIBILITY_GUIDE.md`)
- Uses `axe-core` for WCAG 2.2 A/AA checks (labels, contrast, ARIA, focus visibility).
- **Important:** Automated checks catch structural issues (~30–57% of WCAG criteria) and must be paired with manual keyboard (`Tab`/`Enter`/`Escape`) and screen-reader testing.

## 3. Performance Guide (`PERFORMANCE_GUIDE.md`)
- Uses k6 scenarios (`VUs`, ramp-up, duration) measuring p50, p90, p95, p99 latency, RPS, and error rate.
- Target URLs are validated against SSRF rules (`@shipshape/validation`) and require explicit authorization before execution.

## 4. DevOps & System Design Guides (`DEVOPS_GUIDE.md`, `SYSTEM_DESIGN_GUIDE.md`)
- DevOps validates Dockerfiles, Compose healthchecks, GitHub Actions CI, and K8s probes/limits.
- System Design Studio provides analytical capacity estimates clearly badged as `Analytical Estimate` (not production telemetry).
