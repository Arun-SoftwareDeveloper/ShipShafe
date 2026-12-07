# ShipShape — User Personas

**Document Owner:** Chief Product Officer, Product Manager, Business Analyst  
**Version:** 1.0 (Sprint 0)  

---

## Persona 1: Individual Developer ("Maya Lin" — Full-Stack Engineer)
- **Context:** Works on a fast-moving Next.js + Node.js product; ships features daily.
- **Pain Points:** Doesn't know which tests to write first; forgets WCAG accessibility checks; struggles to debug flaky Playwright or slow MongoDB queries; overwhelmed by separate CI, security, and k6 tools.
- **ShipShape Goals:** Connect a repo, get an architecture map + prioritized test strategy, run checks locally or in workers, use **Beginner Mode** or **Engineering Mode** to understand failures, and apply verified patches.

## Persona 2: QA Engineer ("Devon Patel" — Senior QA Automation Lead)
- **Context:** Owns regression, API contracts, E2E journeys, accessibility (WCAG 2.2 AA), and visual regression across multiple services.
- **Pain Points:** Brittle selectors, scattered test reports, manual triage of failed runs, no unified view linking a failing E2E test to backend logs or DB slowness.
- **ShipShape Goals:** Centralize unit, API, DB, Playwright, axe-core, and visual regression suites; review and approve AI-generated test plans; rerun only failed tests; export audit-ready QA reports.

## Persona 3: DevOps / Platform Engineer ("Elena Rostova" — Staff SRE / DevOps)
- **Context:** Manages Dockerfiles, GitHub Actions, Kubernetes manifests, Terraform, and staging/production deployments.
- **Pain Points:** Developers push Dockerfiles without healthchecks, K8s deployments without resource limits or probes, and untested performance regressions.
- **ShipShape Goals:** Automated Dockerfile/Compose/K8s/Terraform static analysis, CI/CD template generation, safe k6 load testing against staging, OpenTelemetry trace/log correlation, and strict Release Quality Gates.

## Persona 4: Engineering Manager ("Marcus Vance" — VP / Engineering Manager)
- **Context:** Accountable for release velocity, uptime, security compliance, and team sprint predictability.
- **Pain Points:** Cannot tell whether a release is truly ready without chasing 4 leads across Slack, Jira, and CI dashboards.
- **ShipShape Goals:** Single Release Quality Gate (`Pass` / `Pass with Warnings` / `Blocked`) with clear evidence, exception audit trails, sprint boards, issue ownership, and executive health summaries.
