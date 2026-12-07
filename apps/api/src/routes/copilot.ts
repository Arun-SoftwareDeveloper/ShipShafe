import { Router } from 'express';
import { z } from 'zod';
import type { AppConfig } from '@shipshape/config';
import { AINotConfiguredError, askCopilot } from '@shipshape/ai-engine';
import { requireAuth } from '../middleware/auth.js';

const copilotChatSchema = z.object({
  question: z.string().trim().min(3, 'Question must be at least 3 characters').max(2000),
  contextSnippet: z.string().max(6000).optional(),
});

export function createCopilotRouter(config: AppConfig): Router {
  const router = Router();
  router.use(requireAuth(config));

  router.post('/chat', async (req, res) => {
    const input = copilotChatSchema.parse(req.body);
    try {
      const result = await askCopilot(input, config);
      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (err) {
      if (err instanceof AINotConfiguredError) {
        res.status(503).json({
          success: false,
          error: {
            code: err.code,
            message: err.message,
          },
        });
        return;
      }
      throw err;
    }
  });

  return router;
}
