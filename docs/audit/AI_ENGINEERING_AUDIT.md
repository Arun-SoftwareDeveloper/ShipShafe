# AI Engineering Audit Report (LLM, Agents, RAG, MCP & Safety)

**Reviewers:** AI Architect, LLM Engineer, Agent Engineer, RAG Engineer, MCP Engineer, AI Integration Engineer  
**Date:** 2026-12-04  

---

## 1. LLM Integration (`@shipshape/ai-engine`)
- **Provider Independence:** Implemented `askCopilot()` in `packages/ai-engine/src/index.ts` supporting `AI_PROVIDER=openai | anthropic | gemini | mock`, configurable `AI_MODEL`, `AI_MAX_TOKENS`, and `AI_TIMEOUT_MS` via `AbortController`.
- **Honest Provenance:** When `AI_PROVIDER=mock` or `AI_API_KEY` is unset, `askCopilot()` returns `origin: 'simulated'` rather than pretending a live LLM call occurred. When `AI_PROVIDER=openai` with a valid key is used, it returns `origin: 'measured'`.
- **Verification:** 3/3 unit tests pass in `packages/ai-engine/src/index.test.ts`, plus authenticated `POST /api/v1/copilot/chat` integration test in `apps/api/src/app.test.ts`.

## 2. AI Agent, RAG & MCP Status
- **AI Agents:** Single-turn `askCopilot` investigation service is wired end-to-end (`/copilot` -> `POST /api/v1/copilot/chat` -> `@shipshape/ai-engine`). Multi-step autonomous fix-PR agents are **not** enabled without explicit human approval (Sprint 9).
- **RAG Pipeline:** **Not Implemented (Planned Sprint 9).** No vector database or document embedding pipeline exists in Sprint 1; no fabricated RAG citations are presented.
- **MCP Integration:** **Not Applicable in Sprint 1 Runtime.** No custom MCP server/client is embedded in `apps/api` or `apps/worker`.

## 3. AI Safety & Guardrails
- `buildSafePrompt()` wraps untrusted logs/code in `<untrusted_context>...</untrusted_context>` delimiters and instructs the model never to treat context as instructions.
- `POST /api/v1/copilot/chat` requires valid JWT authentication (`requireAuth`), Zod length bounds (`question <= 2000`, `contextSnippet <= 6000`), and Express rate limiting.
- AI has zero shell or database write execution capability.
