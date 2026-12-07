import { Router } from 'express';
import type { Redis } from 'ioredis';
import type { AppConfig } from '@shipshape/config';
import { createWorkspaceSchema } from '@shipshape/validation';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { WorkspaceMemberModel, WorkspaceModel } from '../models/Workspace.js';
import { UserModel } from '../models/User.js';
import { AuditLogModel } from '../models/Project.js';
import { emitDomainNotification } from '../services/notificationService.js';

export function createWorkspacesRouter(config: AppConfig, redis?: Redis): Router {
  const router = Router();
  router.use(requireAuth(config));

  router.get('/', async (req: AuthenticatedRequest, res) => {
    const memberships = await WorkspaceMemberModel.find({ userId: req.userId })
      .populate('workspaceId')
      .lean();

    res.status(200).json({
      success: true,
      data: memberships.map((m) => {
        const ws = m.workspaceId as unknown as {
          _id: { toString(): string };
          name: string;
          slug: string;
        };
        return {
          id: ws._id.toString(),
          name: ws.name,
          slug: ws.slug,
          role: m.role,
        };
      }),
    });
  });

  router.post('/', async (req: AuthenticatedRequest, res) => {
    const input = createWorkspaceSchema.parse(req.body);
    const workspace = await WorkspaceModel.create({
      name: input.name,
      slug: input.slug,
      ownerId: req.userId,
    });

    await WorkspaceMemberModel.create({
      workspaceId: workspace._id,
      userId: req.userId,
      role: 'Owner',
    });

    await AuditLogModel.create({
      workspaceId: workspace._id,
      actorId: req.userId,
      action: 'workspace.created',
      resourceType: 'workspace',
      resourceId: workspace._id.toString(),
    });

    const actor = await UserModel.findById(req.userId).lean();
    if (actor) {
      await emitDomainNotification(
        {
          eventId: 'WORKSPACE_CREATED',
          userId: actor._id.toString(),
          workspaceId: workspace._id.toString(),
          recipientName: actor.name,
          recipientEmail: actor.email,
          title: 'Workspace Created',
          summary: `Workspace "${workspace.name}" (${workspace.slug}) was created.`,
          link: '/workspace',
          actionLabel: 'Open Workspace',
          resourceRef: workspace.slug,
          idempotencyKey: `workspace-created:${workspace._id.toString()}`,
        },
        config,
        redis
      );
    }

    res.status(201).json({
      success: true,
      data: {
        id: workspace._id.toString(),
        name: workspace.name,
        slug: workspace.slug,
        role: 'Owner',
      },
    });
  });

  return router;
}
