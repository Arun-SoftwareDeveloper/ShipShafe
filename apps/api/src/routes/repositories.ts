import path from 'node:path';
import { Router } from 'express';
import { z } from 'zod';
import type { AppConfig } from '@shipshape/config';
import { analyzeRepositoryStatic } from '@shipshape/repo-analyzer';
import { requireAuth } from '../middleware/auth.js';

const analyzeSchema = z.object({
  target: z.enum(['shipshape', 'tracemind', 'replayharbor', 'careertrace']).default('shipshape'),
});

const ALLOWED_WORKSPACE_ROOT = path.resolve(process.cwd(), '../../..');

export function createRepositoriesRouter(config: AppConfig): Router {
  const router = Router();
  router.use(requireAuth(config));

  router.post('/analyze', (req, res) => {
    const input = analyzeSchema.parse(req.body);
    const resolved = path.resolve(ALLOWED_WORKSPACE_ROOT, input.target);
    if (!resolved.startsWith(ALLOWED_WORKSPACE_ROOT)) {
      res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN_PATH', message: 'Invalid repository target path' },
      });
      return;
    }

    const report = analyzeRepositoryStatic(resolved);
    res.status(200).json({
      success: true,
      data: report,
    });
  });

  return router;
}
