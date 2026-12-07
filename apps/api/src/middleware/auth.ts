import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import type { AppConfig } from '@shipshape/config';
import type { WorkspaceRole } from '@shipshape/shared-types';

export interface AuthenticatedRequest extends Request {
  userId?: string;
  userEmail?: string;
  workspaceRole?: WorkspaceRole;
}

export function requireAuth(config: AppConfig) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Missing or invalid authorization token' },
      });
      return;
    }

    const token = authHeader.slice('Bearer '.length).trim();
    try {
      const payload = jwt.verify(token, config.JWT_SECRET) as {
        sub: string;
        email: string;
      };
      req.userId = payload.sub;
      req.userEmail = payload.email;
      next();
    } catch {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_TOKEN', message: 'Token is expired or invalid' },
      });
    }
  };
}
