import crypto from 'node:crypto';
import { Queue } from 'bullmq';
import type { Redis } from 'ioredis';
import type { AppConfig } from '@shipshape/config';
import {
  EMAIL_EVENT_REGISTRY,
  sendTransactionalEmail,
  type EmailEventId,
  type EmailTemplatePayload,
} from '@shipshape/email-engine';
import {
  EmailDeliveryLogModel,
  InAppNotificationModel,
  NotificationPreferenceModel,
} from '../models/Notification.js';

export const EMAIL_QUEUE_NAME = 'shipshape-email-delivery';

export interface DomainNotificationInput {
  eventId: EmailEventId;
  userId: string;
  workspaceId?: string;
  recipientName: string;
  recipientEmail: string;
  title: string;
  summary: string;
  link: string;
  actionLabel: string;
  resourceRef?: string;
  idempotencyKey?: string;
}

export async function emitDomainNotification(
  input: DomainNotificationInput,
  config: AppConfig,
  redis?: Redis
): Promise<void> {
  const meta = EMAIL_EVENT_REGISTRY[input.eventId];
  const idempotencyKey =
    input.idempotencyKey ??
    crypto
      .createHash('sha256')
      .update(`${input.eventId}:${input.userId}:${input.resourceRef ?? ''}:${Date.now()}`)
      .digest('hex');

  // 1. Always persist In-App Notification first (email failures never erase in-app notices)
  await InAppNotificationModel.create({
    userId: input.userId,
    workspaceId: input.workspaceId,
    eventId: input.eventId,
    title: input.title,
    message: input.summary,
    link: input.link,
  });

  // 2. Check user preferences (mandatory security/system alerts cannot be suppressed)
  const prefs = await NotificationPreferenceModel.findOne({ userId: input.userId }).lean();
  const categoryEnabled = prefs ? prefs[meta.category] !== false : true;
  if (!meta.mandatory && !categoryEnabled) {
    return;
  }

  // 3. Deduplicate via unique idempotencyKey
  const existing = await EmailDeliveryLogModel.findOne({ idempotencyKey }).lean();
  if (existing) {
    return;
  }

  const log = await EmailDeliveryLogModel.create({
    idempotencyKey,
    userId: input.userId,
    workspaceId: input.workspaceId,
    eventId: input.eventId,
    templateId: meta.templateId,
    recipientEmail: input.recipientEmail,
    status: 'QUEUED',
  });

  const payload: EmailTemplatePayload = {
    eventId: input.eventId,
    recipientName: input.recipientName,
    recipientEmail: input.recipientEmail,
    summary: input.summary,
    actionUrl: `${config.ALLOWED_ORIGIN}${input.link}`,
    actionLabel: input.actionLabel,
    resourceRef: input.resourceRef,
  };

  if (redis) {
    const queue = new Queue(EMAIL_QUEUE_NAME, { connection: redis });
    await queue.add(
      input.eventId,
      { deliveryLogId: log._id.toString(), payload },
      {
        jobId: idempotencyKey,
        attempts: 3,
        backoff: { type: 'exponential', delay: 2000 },
        removeOnComplete: 100,
      }
    );
    await queue.close();
  } else {
    // Direct fallback when Redis queue is unavailable in single-process dev mode
    const result = await sendTransactionalEmail(payload, config);
    await EmailDeliveryLogModel.findByIdAndUpdate(log._id, {
      status: result.status,
      providerMessageId: result.messageId,
      providerError: result.error,
    });
  }
}
