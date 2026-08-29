import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth.middleware.js';
import { ERPModule } from '@erp/shared';
import { logger } from '../config/logger.js';

export const auditLogger = (module: ERPModule, actionName: string) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    res.on('finish', () => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        logger.info(`[AUDIT TRAIL] User ${req.user?.email || 'Anonymous'} (${req.user?.role || 'Guest'}) executed '${actionName}' on module '${module}' from IP ${req.ip}`);
      }
    });
    next();
  };
};
