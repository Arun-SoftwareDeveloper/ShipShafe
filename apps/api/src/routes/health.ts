import { Router } from 'express';
import mongoose from 'mongoose';
import type { Redis } from 'ioredis';

export function createHealthRouter(redis?: Redis): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.status(200).json({
      success: true,
      data: {
        service: 'shipshape-api',
        status: 'ok',
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString(),
      },
    });
  });

  router.get('/ready', async (_req, res) => {
    const mongoReady = mongoose.connection.readyState === 1;
    let redisReady = false;
    if (redis) {
      try {
        const pong = await redis.ping();
        redisReady = pong === 'PONG';
      } catch {
        redisReady = false;
      }
    }

    const ready = mongoReady && (!redis || redisReady);
    res.status(ready ? 200 : 503).json({
      success: ready,
      data: {
        mongodb: mongoReady ? 'connected' : 'disconnected',
        redis: redis ? (redisReady ? 'connected' : 'disconnected') : 'not_configured',
      },
    });
  });

  return router;
}
