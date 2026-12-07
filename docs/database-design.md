# ShipShape — Database Design (MongoDB)

**Document Owner:** Database Engineering Team, Software Architect  
**Engine:** MongoDB 7.x + Mongoose 9.x  

---

## 1. Design Principles

1. **Workspace Isolation:** Every tenant-scoped collection includes `workspaceId` (indexed) and is queried with workspace-scoped filters enforced by API middleware.
2. **Bounded Documents:** Large logs, raw stdout, and screenshots are stored as artifact URIs/metadata rather than unbounded arrays inside MongoDB documents.
3. **Retention & TTL:** `auditLogs`, `notifications`, and `serviceMetrics` support TTL or archival policies.

---

## 2. Core Collections & Index Strategy (27 Collections)

| Collection | Primary Purpose | Key Indexes |
| :--- | :--- | :--- |
| `users` | User accounts, password hashes, preferences (`beginner`/`engineering` mode) | `{ email: 1 }` (unique) |
| `workspaces` | Organization/team workspaces & settings | `{ slug: 1 }` (unique), `{ ownerId: 1 }` |
| `workspaceMembers` | User-to-workspace RBAC role mapping (`Owner`..`Viewer`) | `{ workspaceId: 1, userId: 1 }` (unique) |
| `projects` | Software projects under a workspace | `{ workspaceId: 1, slug: 1 }` (unique) |
| `repositories` | Connected GitHub/local repos & encrypted token refs | `{ workspaceId: 1, projectId: 1 }` |
| `repositoryAnalyses` | Tech stack, API routes, DB integrations, complexity metrics | `{ workspaceId: 1, repositoryId: 1, createdAt: -1 }` |
| `architectureModels` | System design models & component graphs | `{ workspaceId: 1, projectId: 1, updatedAt: -1 }` |
| `testStrategies` | AI-generated & human-approved test plans | `{ workspaceId: 1, projectId: 1, createdAt: -1 }` |
| `testSuites` | Logical test suites (Unit, API, E2E, a11y, Visual) | `{ workspaceId: 1, projectId: 1, type: 1 }` |
| `testCases` | Individual test case definitions & automation status | `{ workspaceId: 1, suiteId: 1, priority: 1 }` |
| `testExecutions` | Execution run metadata, BullMQ jobId, status, summary | `{ workspaceId: 1, projectId: 1, createdAt: -1 }` |
| `testResults` | Per-case pass/fail, duration, error summary, artifact refs | `{ executionId: 1, status: 1 }` |
| `performanceRuns` | k6 scenario config + p50/p90/p95/p99, RPS, error % | `{ workspaceId: 1, projectId: 1, createdAt: -1 }` |
| `securityFindings` | OWASP, secret, dependency & header findings (secrets redacted) | `{ workspaceId: 1, projectId: 1, severity: 1, status: 1 }` |
| `accessibilityFindings` | WCAG 2.2 A/AA axe-core & keyboard findings | `{ workspaceId: 1, projectId: 1, impact: 1 }` |
| `infrastructureAnalyses` | Dockerfile, Compose, K8s, Terraform findings | `{ workspaceId: 1, projectId: 1, targetType: 1 }` |
| `deploymentRecords` | Environment deployments, release version, health status | `{ workspaceId: 1, projectId: 1, environment: 1, createdAt: -1 }` |
| `serviceMetrics` | Time-series service latency, error rate, CPU/mem | `{ workspaceId: 1, serviceName: 1, timestamp: -1 }` (TTL optional) |
| `incidents` | Open/resolved incidents, timelines, RCA hypotheses | `{ workspaceId: 1, projectId: 1, status: 1, createdAt: -1 }` |
| `issues` | Unified issue tracker (`New` -> `Verified` / `Accepted Risk`) | `{ workspaceId: 1, projectId: 1, status: 1, assigneeId: 1 }` |
| `fixSuggestions` | AI-proposed patches, rationale, cited evidence | `{ workspaceId: 1, issueId: 1, createdAt: -1 }` |
| `verificationRuns` | Before/after test rerun evidence confirming a fix | `{ workspaceId: 1, issueId: 1, createdAt: -1 }` |
| `releases` | Release candidates, quality gate verdict (`Pass`/`Warn`/`Blocked`) | `{ workspaceId: 1, projectId: 1, version: 1 }` |
| `sprintBoards` | Agile sprint metadata, columns, and task assignments | `{ workspaceId: 1, projectId: 1, status: 1 }` |
| `auditLogs` | Immutable security & approval audit trail | `{ workspaceId: 1, createdAt: -1 }`, `{ actorId: 1 }` |
| `notifications` | User/team alerts and job completion notices | `{ userId: 1, read: 1, createdAt: -1 }` |
| `integrations` | Encrypted OAuth/API/OTel/Sentry integration configs | `{ workspaceId: 1, provider: 1 }` |
