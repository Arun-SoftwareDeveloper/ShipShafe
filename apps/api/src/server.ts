import mongoose from 'mongoose';
import { Redis } from 'ioredis';
import { loadConfig } from '@shipshape/config';
import { createApp } from './app.js';

async function main() {
  const config = loadConfig();

  await mongoose.connect(config.MONGODB_URI);
  console.log('[shipshape-api] Connected to MongoDB');

  const redis = new Redis(config.REDIS_URL, { maxRetriesPerRequest: null });
  redis.on('error', (err) => {
    console.error('[shipshape-api] Redis error:', err.message);
  });

  const app = createApp(config, redis);
  const server = app.listen(config.PORT, () => {
    console.log(`[shipshape-api] Listening on http://localhost:${config.PORT}`);
  });

  const shutdown = async () => {
    console.log('[shipshape-api] Shutting down...');
    server.close();
    await mongoose.disconnect();
    await redis.quit();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('[shipshape-api] Fatal startup error:', err);
  process.exit(1);
});
