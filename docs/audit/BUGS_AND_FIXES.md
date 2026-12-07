# Bugs Discovered & Fixes Implemented

| Issue ID | File Path | Problem Description | Root Cause | Severity | Fix Implemented | Verification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AUD-001** | `packages/validation/src/index.ts` | Email normalization failed on leading/trailing spaces | `.email()` ran before `.trim()` | Medium | Moved `.trim().toLowerCase()` before `.email()` | `packages/validation/src/index.test.ts` (4/4 pass) |
| **AUD-002** | `apps/web/src/app/copilot/page.tsx` + `apps/api` | Copilot returned static text and had no backend LLM endpoint | Missing `@shipshape/ai-engine` & `/api/v1/copilot/chat` | High | Created `@shipshape/ai-engine`, `POST /api/v1/copilot/chat`, and wired `/copilot` UI | 3/3 AI engine tests + API integration test (401/200) |
| **AUD-003** | `apps/web/src/app/workspace/page.tsx` | Projects page had no live project list or create form | Missing frontend query/mutation wiring | High | Wired `GET`/`POST /api/v1/workspaces/:id/projects` with skeletons, errors, and toasts | Typecheck + `next build` |
| **AUD-004** | `apps/web/src/app/login/page.tsx` | `workspaces` array stayed empty in `useAuthStore` after login | Login response only returned `{ token, user }` | Medium | Added `GET /api/v1/auth/me` hydration right after login | Typecheck + `next build` |
