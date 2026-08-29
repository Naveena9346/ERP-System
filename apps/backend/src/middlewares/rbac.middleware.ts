import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth.middleware.js';
import { ERPModule, ActionPermission, hasPermission } from '@erp/shared';

export const authorize = (module: ERPModule, action: ActionPermission) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required for authorization check.',
        errors: ['UNAUTHENTICATED']
      });
      return;
    }

    const isPermitted = hasPermission(req.user.role, module, action);

    if (!isPermitted) {
      res.status(403).json({
        success: false,
        message: `Forbidden. Role '${req.user.role}' lacks '${action}' permission on module '${module}'.`,
        errors: ['INSUFFICIENT_PERMISSIONS']
      });
      return;
    }

    next();
  };
};
