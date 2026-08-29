import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger.js';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  logger.error(`[Unhandled Exception] ${err.name}: ${err.message}`, { stack: err.stack, path: req.path });

  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error occurred.',
    errors: [err.name || 'SERVER_ERROR']
  });
};
