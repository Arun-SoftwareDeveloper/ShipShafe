# ShipShape — Architecture Decision Records (ADRs)

**Document Owner:** CTO, Software Architect  

---

## ADR-001: npm Workspaces Monorepo
- **Decision:** Use native `npm` workspaces (`Node.js v20.19.0`, `npm 10.8.2`) with TypeScript project references / shared workspace packages.
- **Rationale:** Zero extra global package manager prerequisite on Windows/Linux/CI; native workspace linking for `apps/*` and `packages/*`.
- **Trade-off:** Slightly less aggressive caching than pnpm/Turborepo, acceptable for clean builds and easy to layer Turborepo later without restructuring.

## ADR-002: Express 5 + Zod + Mongoose 9 for `apps/api`
- **Decision:** Use Express 5.x for native async error handling and updated `path-to-regexp` security, paired with Zod for runtime request validation and Mongoose 9 for MongoDB schemas/indexes.
- **Rationale:** Matches PRD stack requirements, provides end-to-end TypeScript safety via shared `@shipshape/validation` schemas.

## ADR-003: BullMQ + Redis for Asynchronous Test & Analysis Workers
- **Decision:** Offload repository cloning/inspection, Playwright E2E, axe-core, k6, and security scans to `apps/worker` via BullMQ queues.
- **Rationale:** Prevents event-loop blocking in `apps/api`, enables per-queue concurrency limits, job cancellation, retries, and future horizontal worker scaling.

## ADR-004: Provider-Independent AI Engine
- **Decision:** Abstract AI calls behind an `AIProvider` interface (`OpenAI`, `Anthropic`, `Gemini`, `Local/Mock`) with configurable model, timeout, max tokens, and cost budget.
- **Rationale:** Avoids vendor lock-in and ensures the platform remains functional and testable locally even without paid LLM API keys.

## ADR-005: Strict Separation of Real Execution vs. Analytical Simulation
- **Decision:** Every metric, finding, and capacity model carries an explicit `origin` (`"measured" | "simulated" | "estimated"`) field in `shared-types`.
- **Rationale:** Guarantees engineering trustworthiness; users and reviewers always know whether data came from real execution or a mathematical model.
