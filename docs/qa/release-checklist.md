# ShipShape — QA Test Cases, Execution Results & Release Checklist

## Core Foundation Test Cases (Sprint 1)
- `TC-001`: `@shipshape/validation` rejects SSRF private/metadata URLs (`http://169.254.169.254/latest/meta-data`) and accepts valid HTTPS targets.
- `TC-002`: `@shipshape/validation` enforces strong password and valid workspace slug rules.
- `TC-003`: `@shipshape/config` loads typed defaults and validates AES-256-GCM encryption helper round-trip.
- `TC-004`: `apps/api` `GET /health` returns `200 OK` with service metadata.
- `TC-005`: `apps/api` rejects unauthenticated requests to `/api/v1/workspaces` with `401`.
- `TC-006`: `apps/api` enforces RBAC (`Viewer` cannot create projects; `Owner`/`Developer` can).

## Release Checklist
- [ ] All unit & integration tests pass (`npm test`)
- [ ] TypeScript typecheck passes across all workspaces (`npm run typecheck`)
- [ ] No critical vulnerabilities in `npm audit`
- [ ] Documentation updated for any API/schema changes
