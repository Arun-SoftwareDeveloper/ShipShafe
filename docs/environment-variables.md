# ShipShape — Environment Variables Reference

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | Yes | `development` | Runtime environment (`development`, `test`, `production`) |
| `PORT` | No | `4000` | Express API server port |
| `NEXT_PUBLIC_API_URL` | Yes | `http://localhost:4000` | Base URL for Next.js frontend to reach API |
| `MONGODB_URI` | Yes | `mongodb://localhost:27017/shipshape` | MongoDB connection string |
| `REDIS_URL` | Yes | `redis://localhost:6379` | Redis connection string for BullMQ |
| `JWT_SECRET` | Yes | — | Signing secret for JWTs (min 32 chars in production) |
| `JWT_EXPIRES_IN` | No | `7d` | Access token TTL |
| `ENCRYPTION_KEY` | Yes | — | 32-byte hex key for AES-256-GCM integration secrets |
| `AI_PROVIDER` | No | `mock` | `openai`, `anthropic`, `gemini`, or `mock` |
| `AI_API_KEY` | No | — | API key for configured AI provider |
| `AI_MODEL` | No | `gpt-4o-mini` | Model identifier for AI Copilot |
| `ALLOW_LOCAL_TARGETS` | No | `true` | Permit localhost targets for k6/Playwright in dev |
