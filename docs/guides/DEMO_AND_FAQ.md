# Recruiter Demo Guide, Troubleshooting, FAQ & Changelog

## Recruiter Demo Guide (`DEMO_GUIDE.md` / `RECRUITER_GUIDE.md`)
1. Open `/demo` for the 8-step guided 5–10 minute evaluation tour.
2. Open `/showcase` to inspect real application screenshots and original visual assets.
3. Open `/highlights` to review the TypeScript monorepo, RBAC, SSRF defenses, and `@universe/ui` design system.
4. Demo account email: `nexusoperations001@gmail.com` (provisioned locally via `npm run seed:demo --workspace=apps/api`; only the bcrypt hash is stored).

## Troubleshooting & FAQ (`TROUBLESHOOTING.md` / `FAQ.md`)
- **API shows Offline on `/`:** Start MongoDB/Redis via Docker Compose and run `npm run dev:api`.
- **Are demo metrics real?** Real foundation tests (`11/11` Vitest/Supertest + `6/6` `@universe/ui`) and live `/health` probes are badged `Measured`; sample fixtures are badged `Demo Fixture (Simulated)` or `Analytical Estimate`.

## Changelog (`CHANGELOG.md`)
- **v0.1.0 (Sprint 0–1 + Design System + Onboarding/Showcase):** Full monorepo foundation, Express 5 API + RBAC, BullMQ worker runtime, ShipShape UI + `@universe/ui` shared design system, 9-step onboarding, recruiter demo, and documentation suite.
