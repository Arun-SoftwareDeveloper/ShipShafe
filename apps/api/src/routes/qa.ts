import path from 'node:path';
import { Router } from 'express';
import { z } from 'zod';
import type { AppConfig } from '@shipshape/config';
import { analyzeRepositoryStatic } from '@shipshape/repo-analyzer';
import { generateTestStrategy, runSafeApiProbe } from '@shipshape/test-engine';
import { createTargetUrlSchema } from '@shipshape/validation';
import { requireAuth } from '../middleware/auth.js';

const strategySchema = z.object({
  target: z.enum(['shipshape', 'tracemind', 'replayharbor', 'careertrace']).default('shipshape'),
});

const ALLOWED_WORKSPACE_ROOT = path.resolve(process.cwd(), '../../..');

export function createQaRouter(config: AppConfig): Router {
  const router = Router();
  router.use(requireAuth(config));

  router.post('/strategy', (req, res) => {
    const input = strategySchema.parse(req.body);
    const resolved = path.resolve(ALLOWED_WORKSPACE_ROOT, input.target);
    const report = analyzeRepositoryStatic(resolved);
    const testCases = generateTestStrategy(report);
    res.status(200).json({
      success: true,
      data: {
        target: input.target,
        totalCases: testCases.length,
        testCases,
      },
    });
  });

  router.post('/api-probe', async (req, res) => {
    const probeSchema = z.object({
      url: createTargetUrlSchema(config.ALLOW_LOCAL_TARGETS),
      method: z.enum(['GET', 'HEAD']).default('GET'),
    });
    const input = probeSchema.parse(req.body);
    const result = await runSafeApiProbe(input.url, input.method, config.ALLOW_LOCAL_TARGETS);
    res.status(200).json({
      success: true,
      data: result,
    });
  });

  return router;
}
