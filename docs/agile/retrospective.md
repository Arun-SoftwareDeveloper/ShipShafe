# ShipShape — Sprint Retrospective & Technical Debt

## Sprint 0 Retrospective
- **What went well:** Clear separation of control plane (`apps/api`) and isolated workers (`apps/worker`), explicit security boundaries defined upfront.
- **What to watch:** Keep `npm` workspace builds fast and ensure every module ships with real Vitest/Supertest/Playwright verification rather than UI-only placeholders.

## Technical Debt Register
| ID | Area | Description | Target Resolution |
| :--- | :--- | :--- | :--- |
| TD-001 | Auth | Add refresh token rotation & HTTP-only cookie session option alongside Bearer JWT | Sprint 2 |
| TD-002 | Storage | Add S3-compatible object storage adapter alongside local artifact directory | Sprint 4 |
