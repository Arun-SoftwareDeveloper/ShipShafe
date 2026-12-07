import { Router } from 'express';
import { z } from 'zod';
import type { AppConfig } from '@shipshape/config';
import { sendTransactionalEmail } from '@shipshape/email-engine';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import {
  EmailDeliveryLogModel,
  InAppNotificationModel,
  NotificationPreferenceModel,
} from '../models/Notification.js';
import { WorkspaceMemberModel } from '../models/Workspace.js';

const updatePrefsSchema = z.object({
  accountSecurity: z.boolean().optional(),
  workspaceAndProjects: z.boolean().optional(),
  backgroundJobs: z.boolean().optional(),
  systemAlerts: z.boolean().optional(),
  digestMode: z.enum(['immediate', 'daily_digest']).optional(),
});

export function createNotificationsRouter(config: AppConfig): Router {
  const router = Router();
  router.use(requireAuth(config));

  router.get('/', async (req: AuthenticatedRequest, res) => {
    const [items, unreadCount] = await Promise.all([
      InAppNotificationModel.find({ userId: req.userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .lean(),
      InAppNotificationModel.countDocuments({ userId: req.userId, read: false }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        unreadCount,
        items: items.map((n) => ({
          id: n._id.toString(),
          eventId: n.eventId,
          title: n.title,
          message: n.message,
          link: n.link,
          read: n.read,
          createdAt: n.createdAt.toISOString(),
        })),
      },
    });
  });

  router.patch('/read-all', async (req: AuthenticatedRequest, res) => {
    await InAppNotificationModel.updateMany(
      { userId: req.userId, read: false },
      { $set: { read: true } }
    );
    res.status(200).json({ success: true, data: { updated: true } });
  });

  router.patch('/:id/read', async (req: AuthenticatedRequest, res) => {
    const updated = await InAppNotificationModel.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: { read: true } },
      { new: true }
    ).lean();
    if (!updated) {
      res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Notification not found' },
      });
      return;
    }
    res.status(200).json({ success: true, data: { id: updated._id.toString(), read: true } });
  });

  router.get('/preferences', async (req: AuthenticatedRequest, res) => {
    const prefs =
      (await NotificationPreferenceModel.findOne({ userId: req.userId }).lean()) ?? {
        accountSecurity: true,
        workspaceAndProjects: true,
        backgroundJobs: true,
        systemAlerts: true,
        digestMode: 'immediate',
      };
    res.status(200).json({ success: true, data: prefs });
  });

  router.put('/preferences', async (req: AuthenticatedRequest, res) => {
    const input = updatePrefsSchema.parse(req.body);
    const updated = await NotificationPreferenceModel.findOneAndUpdate(
      { userId: req.userId },
      { $set: { ...input, accountSecurity: true } }, // mandatory security alerts enforced
      { upsert: true, new: true }
    ).lean();
    res.status(200).json({ success: true, data: updated });
  });

  router.get('/admin/deliveries', async (req: AuthenticatedRequest, res) => {
    const adminMembership = await WorkspaceMemberModel.findOne({
      userId: req.userId,
      role: { $in: ['Owner', 'Admin'] },
    }).lean();
    if (!adminMembership) {
      res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Admin or Owner role required for email monitoring' },
      });
      return;
    }

    const logs = await EmailDeliveryLogModel.find().sort({ createdAt: -1 }).limit(100).lean();
    res.status(200).json({
      success: true,
      data: logs.map((l) => ({
        id: l._id.toString(),
        eventId: l.eventId,
        templateId: l.templateId,
        recipientEmail: l.recipientEmail,
        status: l.status,
        retryCount: l.retryCount,
        providerError: l.providerError,
        createdAt: l.createdAt.toISOString(),
      })),
    });
  });

  router.post('/admin/deliveries/:id/retry', async (req: AuthenticatedRequest, res) => {
    const adminMembership = await WorkspaceMemberModel.findOne({
      userId: req.userId,
      role: { $in: ['Owner', 'Admin'] },
    }).lean();
    if (!adminMembership) {
      res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Admin or Owner role required' },
      });
      return;
    }

    const log = await EmailDeliveryLogModel.findById(req.params.id);
    if (!log) {
      res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Delivery log not found' },
      });
      return;
    }

    const result = await sendTransactionalEmail(
      {
        eventId: log.eventId,
        recipientName: 'ShipShape User',
        recipientEmail: log.recipientEmail,
        summary: `Administrative retry for ${log.eventId}.`,
        actionUrl: config.ALLOWED_ORIGIN,
        actionLabel: 'Open ShipShape',
      },
      config
    );
    log.status = result.status;
    log.retryCount += 1;
    log.providerError = result.error;
    log.providerMessageId = result.messageId;
    await log.save();

    res.status(200).json({ success: true, data: { id: log._id.toString(), status: log.status } });
  });

  return router;
}
