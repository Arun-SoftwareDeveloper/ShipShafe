import type { NextFunction, Response } from 'express';
import mongoose from 'mongoose';
import type { WorkspaceRole } from '@shipshape/shared-types';
import { WorkspaceMemberModel } from '../models/Workspace.js';
import type { AuthenticatedRequest } from './auth.js';

export const ROLE_HIERARCHY: Record<WorkspaceRole, number> = {
  Owner: 100,
  Admin: 80,
  'DevOps Engineer': 60,
  'QA Engineer': 60,
  Developer: 50,
  Viewer: 10,
};

export function hasAllowedRole(
  actualRole: WorkspaceRole,
  allowedRoles: WorkspaceRole[]
): boolean {
  if (allowedRoles.includes(actualRole)) return true;
  if (actualRole === 'Owner') return true;
  return false;
}

/**
 * Enforces workspace-level tenant isolation and server-side RBAC.
 */
export function requireWorkspaceRole(allowedRoles: WorkspaceRole[]) {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    const workspaceId = req.params.workspaceId;
    const userId = req.userId;

    if (!userId || !workspaceId || !mongoose.isValidObjectId(workspaceId)) {
      res.status(400).json({
        success: false,
        error: { code: 'INVALID_WORKSPACE', message: 'Valid workspaceId is required' },
      });
      return;
    }

    const membership = await WorkspaceMemberModel.findOne({
      workspaceId,
      userId,
    }).lean();

    if (!membership) {
      res.status(403).json({
        success: false,
        error: {
          code: 'WORKSPACE_FORBIDDEN',
          message: 'You do not have access to this workspace',
        },
      });
      return;
    }

    if (!hasAllowedRole(membership.role, allowedRoles)) {
      res.status(403).json({
        success: false,
        error: {
          code: 'INSUFFICIENT_ROLE',
          message: `Role '${membership.role}' is not permitted for this action`,
        },
      });
      return;
    }

    req.workspaceRole = membership.role;
    next();
  };
}
