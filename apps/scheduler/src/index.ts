import { Queue } from 'bullmq';
import { Redis } from 'ioredis';
import { loadConfig } from '@shipshape/config';
import { QUEUE_NAMES } from '@shipshape/shared-types';

const config = loadConfig();
const connection = new Redis(config.REDIS_URL, { maxRetriesPerRequest: null });

const qaQueue = new Queue(QUEUE_NAMES.QA_EXECUTION, { connection });

console.log('[shipshape-scheduler] Scheduler online (ready for recurring schedules)');

const shutdown = async () => {
  await qaQueue.close();
  await connection.quit();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
