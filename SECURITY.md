# Security Policy

## Reporting a Vulnerability
If you discover a security issue in **ShipShape**, please report it responsibly to `nexusoperations001@gmail.com` instead of opening a public issue.

## Built-In Security Controls
- **Server-Side RBAC & Workspace Isolation:** Enforced across all `/api/v1/workspaces/:workspaceId/*` routes.
- **SSRF Protection:** `@shipshape/validation` blocks RFC1918 private ranges, loopback (unless `ALLOW_LOCAL_TARGETS=true`), and cloud metadata IPs (`169.254.169.254`).
- **Secret Hygiene:** Integration tokens encrypted with `AES-256-GCM`; logs and reports redact tokens (`ghp_***`, `sk-***`, `Bearer`).
- **Production Startup Guard:** `loadConfig()` blocks `NODE_ENV=production` startup if default `JWT_SECRET` or `ENCRYPTION_KEY` values are used.
