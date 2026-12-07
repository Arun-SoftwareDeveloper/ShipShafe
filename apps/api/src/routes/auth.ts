import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import type { Redis } from 'ioredis';
import type { AppConfig } from '@shipshape/config';
import {
  loginSchema,
  registerSchema,
  updatePreferencesSchema,
} from '@shipshape/validation';
import { UserModel } from '../models/User.js';
import { WorkspaceMemberModel, WorkspaceModel } from '../models/Workspace.js';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { emitDomainNotification } from '../services/notificationService.js';

export function createAuthRouter(config: AppConfig, redis?: Redis): Router {
  const router = Router();

  router.post('/register', async (req, res) => {
    const input = registerSchema.parse(req.body);
    const existing = await UserModel.findOne({ email: input.email }).lean();
    if (existing) {
      res.status(409).json({
        success: false,
        error: { code: 'EMAIL_EXISTS', message: 'An account with this email already exists' },
      });
      return;
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await UserModel.create({
      email: input.email,
      passwordHash,
      name: input.name,
      experienceMode: 'beginner',
    });

    const slugBase = input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'personal';
    const workspace = await WorkspaceModel.create({
      name: `${input.name}'s Workspace`,
      slug: `${slugBase}-${user._id.toString().slice(-6)}`,
      ownerId: user._id,
    });

    await WorkspaceMemberModel.create({
      workspaceId: workspace._id,
      userId: user._id,
      role: 'Owner',
    });

    const token = jwt.sign(
      { sub: user._id.toString(), email: user.email },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRES_IN } as SignOptions
    );

    await emitDomainNotification(
      {
        eventId: 'USER_REGISTERED',
        userId: user._id.toString(),
        workspaceId: workspace._id.toString(),
        recipientName: user.name,
        recipientEmail: user.email,
        title: 'Welcome to ShipShape',
        summary: `Your account and personal workspace "${workspace.name}" are ready.`,
        link: '/onboarding',
        actionLabel: 'Start Onboarding',
        resourceRef: workspace.slug,
        idempotencyKey: `user-registered:${user._id.toString()}`,
      },
      config,
      redis
    );

    res.status(201).json({
      success: true,
      data: {
        token,
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          experienceMode: user.experienceMode,
          createdAt: user.createdAt.toISOString(),
        },
        defaultWorkspace: {
          id: workspace._id.toString(),
          name: workspace.name,
          slug: workspace.slug,
          role: 'Owner',
        },
      },
    });
  });

  router.post('/login', async (req, res) => {
    const input = loginSchema.parse(req.body);
    const user = await UserModel.findOne({ email: input.email });
    if (!user) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' },
      });
      return;
    }

    const valid = await bcrypt.compare(input.password, user.passwordHash);
    if (!valid) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' },
      });
      return;
    }

    const token = jwt.sign(
      { sub: user._id.toString(), email: user.email },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRES_IN } as SignOptions
    );

    await emitDomainNotification(
      {
        eventId: 'LOGIN_FROM_NEW_DEVICE',
        userId: user._id.toString(),
        recipientName: user.name,
        recipientEmail: user.email,
        title: 'New Sign-In Detected',
        summary: `A sign-in to your ShipShape account occurred from ${req.headers['user-agent'] ?? 'web client'}.`,
        link: '/notifications',
        actionLabel: 'Review Security Activity',
      },
      config,
      redis
    );

    res.status(200).json({
      success: true,
      data: {
        token,
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          experienceMode: user.experienceMode,
          createdAt: user.createdAt.toISOString(),
        },
      },
    });
  });

  router.get('/me', requireAuth(config), async (req: AuthenticatedRequest, res) => {
    const user = await UserModel.findById(req.userId).lean();
    if (!user) {
      res.status(404).json({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'User not found' },
      });
      return;
    }

    const memberships = await WorkspaceMemberModel.find({ userId: user._id })
      .populate('workspaceId')
      .lean();

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          experienceMode: user.experienceMode,
          createdAt: user.createdAt.toISOString(),
        },
        workspaces: memberships.map((m) => {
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
      },
    });
  });

  router.patch(
    '/preferences',
    requireAuth(config),
    async (req: AuthenticatedRequest, res) => {
      const input = updatePreferencesSchema.parse(req.body);
      const user = await UserModel.findByIdAndUpdate(
        req.userId,
        { experienceMode: input.experienceMode },
        { new: true }
      ).lean();

      if (!user) {
        res.status(404).json({
          success: false,
          error: { code: 'USER_NOT_FOUND', message: 'User not found' },
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: { experienceMode: user.experienceMode },
      });
    }
  );

  return router;
}
