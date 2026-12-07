import express, { type Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import type { Redis } from 'ioredis';
import type { AppConfig } from '@shipshape/config';
import { createHealthRouter } from './routes/health.js';
import { createAuthRouter } from './routes/auth.js';
import { createWorkspacesRouter } from './routes/workspaces.js';
import { createProjectsRouter } from './routes/projects.js';
import { createCopilotRouter } from './routes/copilot.js';
import { createNotificationsRouter } from './routes/notifications.js';
import { createRepositoriesRouter } from './routes/repositories.js';
import { createQaRouter } from './routes/qa.js';
import { errorHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';

export function createApp(config: AppConfig, redis?: Redis): Express {
  const app = express();

  app.use(requestLogger);
  app.use(helmet());
  app.use(
    cors({
      origin: config.ALLOWED_ORIGIN,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.use('/', createHealthRouter(redis));
  app.use('/api/v1/auth', authLimiter, createAuthRouter(config, redis));
  app.use('/api/v1/workspaces', createWorkspacesRouter(config, redis));
  app.use('/api/v1/workspaces/:workspaceId/projects', createProjectsRouter(config, redis));
  app.use('/api/v1/copilot', createCopilotRouter(config));
  app.use('/api/v1/notifications', createNotificationsRouter(config));
  app.use('/api/v1/repositories', createRepositoriesRouter(config));
  app.use('/api/v1/qa', createQaRouter(config));

  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      error: { code: 'NOT_FOUND', message: 'Endpoint not found' },
    });
  });

  app.use(errorHandler);
  return app;
}
