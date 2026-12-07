# ShipShape — DevOps & Deployment Strategy

**Document Owner:** DevOps Engineers, Platform Engineers, SRE  

- **Local Development:** Docker Compose orchestrating MongoDB 7, Redis 7, `apps/api`, `apps/worker`, `apps/scheduler`, and `apps/web` (or running Node apps natively against containerized MongoDB/Redis).
- **CI/CD (GitHub Actions):** Typecheck -> Lint -> Unit & Integration Tests -> Build all workspaces -> Docker build validation -> Security audit (`npm audit`).
- **Health & Readiness:** Every service exposes `/health` (liveness) and `/ready` (dependency check for MongoDB & Redis).
- **Backup & Recovery:** Daily `mongodump` snapshots with retention policy; Redis persistence (`appendonly yes`) for BullMQ job durability.
