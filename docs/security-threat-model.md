# ShipShape — Security Threat Model

**Document Owner:** Security Engineers, CTO  
**Framework:** STRIDE + OWASP Top 10  

---

## 1. Trust Boundaries

1. **Public Internet -> `apps/web` / `apps/api`:** Untrusted user requests, auth credentials, target URLs.
2. **`apps/api` -> `apps/worker` (Untrusted Code & URLs):** Cloned repositories, Dockerfiles, Terraform, target web apps for Playwright/k6.
3. **`apps/api` -> AI Provider:** Repository snippets, logs, and user prompts (potential prompt injection).
4. **Workspace A <-> Workspace B:** Multi-tenant data isolation boundary.

---

## 2. Threat Matrix & Mitigations

| Threat | Category | Mitigation in ShipShape |
| :--- | :--- | :--- |
| **SSRF via Performance/E2E Target URLs** | Tampering / Info Disclosure | Strict URL validator in `@shipshape/validation` blocking private/link-local/metadata IPs (`169.254.169.254`, `10.0.0.0/8`, `127.0.0.1` unless explicitly allowlisted for local dev) + Execution Policy Engine approval. |
| **Arbitrary Code Execution via Repo Analysis** | Elevation of Privilege | `apps/api` never executes repo code. Repo analysis defaults to static AST/file inspection; active test runners run in isolated `apps/worker` processes with timeouts and resource limits. |
| **Cross-Tenant Data Access (IDOR)** | Info Disclosure | Server-side middleware resolves `workspaceMember` role from authenticated `userId` and enforces `workspaceId` on every DB query. |
| **Secret Exposure in Logs & Reports** | Info Disclosure | Secret scanner masks detected tokens (`ghp_***`, `sk-***`) before persistence; integration tokens encrypted at rest with AES-256-GCM. |
| **Prompt Injection via Repo/Logs to AI** | Tampering | AI prompts wrap untrusted repo/log snippets in strict data delimiters; AI has zero direct shell/command execution capability. |
| **Brute Force / API Abuse** | Denial of Service | Express rate limiting on auth and execution endpoints; BullMQ concurrency & queue depth caps. |
| **Prototype Pollution / NoSQL Injection** | Tampering | Zod strict schema validation on all `req.body`/`req.query`/`req.params`; Mongoose 9 strict query casting. |
