# ShipShape Email Architecture & Trigger Registry

**Sender:** `ShipShape <nexusoperations001@gmail.com>`  
**Provider:** Nodemailer SMTP (`EMAIL_PROVIDER=smtp`, Gmail App Password recommended)

## Active Supported Events (Backed by Real Features)
| Event ID | Triggering Action | Backend Source | Template | Mandatory |
| :--- | :--- | :--- | :--- | :--- |
| `USER_REGISTERED` | `POST /api/v1/auth/register` | `apps/api/src/routes/auth.ts` | `welcome` | Yes |
| `LOGIN_FROM_NEW_DEVICE` | `POST /api/v1/auth/login` | `apps/api/src/routes/auth.ts` | `login-security-alert` | Yes |
| `WORKSPACE_CREATED` | `POST /api/v1/workspaces` | `apps/api/src/routes/workspaces.ts` | `workspace-created` | No |
| `PROJECT_CREATED` | `POST /api/v1/workspaces/:id/projects` | `apps/api/src/routes/projects.ts` | `project-created` | No |
| `BACKGROUND_JOB_FAILED` | BullMQ worker failure | `apps/worker/src/index.ts` | `system-alert` | No |
| `SYSTEM_SERVICE_DEGRADED` | Readiness probe failure | `apps/api/src/routes/health.ts` | `system-alert` | Yes |
| `SYSTEM_RECOVERED` | Readiness recovery | `apps/api/src/routes/health.ts` | `system-alert` | No |

## Pipeline Flow
`DB Persist -> emitDomainNotification() -> InAppNotification (MongoDB) -> Preference Check -> EmailDeliveryLog (idempotencyKey) -> BullMQ shipshape-email-delivery (3 retries, exp backoff) -> Nodemailer SMTP -> Status Update (PROVIDER_ACCEPTED | FAILED)`
