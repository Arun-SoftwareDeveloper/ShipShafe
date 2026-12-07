# ShipShape — Self-Testing Strategy

**Document Owner:** QA Manager, Automation QA, Performance, Accessibility & Security Engineers  

## Test Pyramid for ShipShape Itself
1. **Unit Tests (Vitest):** Validation schemas (`@shipshape/validation`), RBAC permission guards, SSRF URL filters, capacity math (`@shipshape/architecture-engine`), secret redaction.
2. **Integration Tests (Vitest + Supertest):** Express 5 API routes, auth flows, workspace isolation, Mongoose schema validation, BullMQ queue enqueueing.
3. **E2E & Accessibility Tests (Playwright + `@axe-core/playwright`):** Login/registration, workspace/project creation, Beginner/Engineering mode toggle, keyboard navigation, WCAG 2.2 AA compliance.
4. **Security Tests:** Cross-tenant IDOR checks, SSRF payload rejection, unauthenticated route rejection, secret redaction in logs/responses.
5. **Performance Tests (k6):** API `/health`, `/auth/login`, and `/projects` under load with p95 < 250ms target in local/staging.
