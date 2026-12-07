import { Worker, type Job } from 'bullmq';
import { Redis } from 'ioredis';
import { loadConfig } from '@shipshape/config';
import { sendTransactionalEmail, type EmailTemplatePayload } from '@shipshape/email-engine';
import { QUEUE_NAMES, type QaExecutionJobPayload, type RepoAnalysisJobPayload } from '@shipshape/shared-types';

const config = loadConfig();
const connection = new Redis(config.REDIS_URL, { maxRetriesPerRequest: null });

async function handleRepoAnalysis(job: Job<RepoAnalysisJobPayload>) {
  console.log(`[worker:repo] Processing job ${job.id} for ${job.data.repositoryUrl}`);
  return { status: 'completed', repositoryId: job.data.repositoryId };
}

async function handleQaExecution(job: Job<QaExecutionJobPayload>) {
  console.log(`[worker:qa] Processing ${job.data.suiteType} suite for execution ${job.data.executionId}`);
  return { status: 'completed', executionId: job.data.executionId };
}

async function handleEmailDelivery(
  job: Job<{ deliveryLogId: string; payload: EmailTemplatePayload }>
) {
  const result = await sendTransactionalEmail(job.data.payload, config);
  if (result.status === 'FAILED') {
    throw new Error(result.error ?? 'Email delivery failed');
  }
  console.log(`[worker:email] Accepted ${job.data.payload.eventId} (${result.messageId ?? 'ok'})`);
  return result;
}

const repoWorker = new Worker<RepoAnalysisJobPayload>(
  QUEUE_NAMES.REPO_ANALYSIS,
  handleRepoAnalysis,
  { connection, concurrency: 2 }
);

const qaWorker = new Worker<QaExecutionJobPayload>(
  QUEUE_NAMES.QA_EXECUTION,
  handleQaExecution,
  { connection, concurrency: 3 }
);

const emailWorker = new Worker<{ deliveryLogId: string; payload: EmailTemplatePayload }>(
  'shipshape-email-delivery',
  handleEmailDelivery,
  { connection, concurrency: 5 }
);

for (const w of [repoWorker, qaWorker, emailWorker]) {
  w.on('failed', (job, err) => {
    console.error(`[worker:${w.name}] Job ${job?.id} failed (attempt ${job?.attemptsMade}):`, err.message);
  });
}

console.log('[shipshape-worker] Workers listening on BullMQ queues (repo, qa, email)');

const shutdown = async () => {
  await Promise.all([repoWorker.close(), qaWorker.close(), emailWorker.close(), connection.quit()]);
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
