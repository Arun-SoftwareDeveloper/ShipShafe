# ShipShape User Guide

**Modes:** Switch between **Beginner Mode** (plain-English explanations of what each check does and why it matters) and **Engineering Mode** (raw logs, selectors, p95/p99 latency, and config diffs) in the bottom-left sidebar at any time.

## Core Workflows
- **Workflow A — Repository Quality Check:** `Projects` -> connect repo or demo fixture -> `Repository Explorer` -> `QA Automation` -> `Reports`.
- **Workflow B — Accessibility Audit:** `Accessibility Lab` -> inspect WCAG 2.2 AA findings & selectors -> apply remediation -> re-run scan.
- **Workflow C — Performance Testing:** `Performance Lab` -> configure target URL & VUs -> authorize via Approval Dialog -> inspect p50/p95/p99 latency.
- **Workflow D — API & Browser Testing:** `QA Automation` -> select browser & environment -> run suite -> inspect logs -> rerun failed.
- **Workflow E — Release Readiness:** `Release Quality Gate` -> review unit/E2E/a11y/security/build checks -> `Pass`, `Pass with Warnings`, or `Blocked`.
