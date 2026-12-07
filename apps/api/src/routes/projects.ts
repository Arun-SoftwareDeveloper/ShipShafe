import { Router } from 'express';
import type { Redis } from 'ioredis';
import type { AppConfig } from '@shipshape/config';
import { createProjectSchema } from '@shipshape/validation';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { requireWorkspaceRole } from '../middleware/rbac.js';
import { AuditLogModel, ProjectModel } from '../models/Project.js';
import { UserModel } from '../models/User.js';
import { emitDomainNotification } from '../services/notificationService.js';

export function createProjectsRouter(config: AppConfig, redis?: Redis): Router {
  const router = Router({ mergeParams: true });
  router.use(requireAuth(config));

  router.get(
    '/',
    requireWorkspaceRole([
      'Owner',
      'Admin',
      'Developer',
      'QA Engineer',
      'DevOps Engineer',
      'Viewer',
    ]),
    async (req: AuthenticatedRequest, res) => {
      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
      const workspaceId = req.params.workspaceId;

      const [projects, total] = await Promise.all([
        ProjectModel.find({ workspaceId })
          .sort({ createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit)
          .lean(),
        ProjectModel.countDocuments({ workspaceId }),
      ]);

      res.status(200).json({
        success: true,
        data: projects.map((p) => ({
          id: p._id.toString(),
          workspaceId: p.workspaceId.toString(),
          name: p.name,
          slug: p.slug,
          description: p.description,
          repositoryUrl: p.repositoryUrl,
          defaultBranch: p.defaultBranch,
          createdAt: p.createdAt.toISOString(),
        })),
        meta: { page, limit, total },
      });
    }
  );

  router.post(
    '/',
    requireWorkspaceRole(['Owner', 'Admin', 'Developer', 'DevOps Engineer']),
    async (req: AuthenticatedRequest, res) => {
      const input = createProjectSchema.parse(req.body);
      const workspaceId = String(req.params.workspaceId);

      const project = await ProjectModel.create({
        workspaceId,
        name: input.name,
        slug: input.slug,
        description: input.description,
        repositoryUrl: input.repositoryUrl,
        defaultBranch: input.defaultBranch,
        createdBy: req.userId,
      });

      await AuditLogModel.create({
        workspaceId,
        actorId: req.userId,
        action: 'project.created',
        resourceType: 'project',
        resourceId: project._id.toString(),
      });

      const actor = await UserModel.findById(req.userId).lean();
      if (actor) {
        await emitDomainNotification(
          {
            eventId: 'PROJECT_CREATED',
            userId: actor._id.toString(),
            workspaceId,
            recipientName: actor.name,
            recipientEmail: actor.email,
            title: 'Project Created',
            summary: `Project "${project.name}" (${project.slug}) was created in your workspace.`,
            link: '/workspace',
            actionLabel: 'View Project',
            resourceRef: project.slug,
            idempotencyKey: `project-created:${project._id.toString()}`,
          },
          config,
          redis
        );
      }

      res.status(201).json({
        success: true,
        data: {
          id: project._id.toString(),
          workspaceId: project.workspaceId.toString(),
          name: project.name,
          slug: project.slug,
          description: project.description,
          repositoryUrl: project.repositoryUrl,
          defaultBranch: project.defaultBranch,
          createdAt: project.createdAt.toISOString(),
        },
      });
    }
  );

  return router;
}
