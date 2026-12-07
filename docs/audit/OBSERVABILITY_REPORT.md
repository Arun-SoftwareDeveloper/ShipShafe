# Observability & Startup Configuration Report

- **Correlation IDs & Structured Logging (`apps/api/src/middleware/requestLogger.ts`):** Every API request receives/propagates `X-Request-Id` and emits structured JSON logs (`{ level, requestId, method, path, status, durationMs }`) on response completion without logging `Authorization` headers or secrets.
- **Health & Readiness (`apps/api/src/routes/health.ts`):** `GET /health` reports uptime and service status; `GET /ready` verifies live MongoDB (`readyState === 1`) and Redis (`PING -> PONG`) connectivity.
- **Startup Guards (`packages/config/src/index.ts`):** Fails fast in `NODE_ENV=production` if default `JWT_SECRET` or `ENCRYPTION_KEY` values are present.
