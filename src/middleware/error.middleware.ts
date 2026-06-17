import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import { AppError } from '../core/errors/AppError';
import { logger } from '../infrastructure/logger/logger';
import { errorResponse } from '../core/types/api.types';
import { env } from '../config/env';

export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Operational errors (our own AppError subclasses)
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      ...errorResponse(err.message),
      code: err.code,
    });
    return;
  }

  // Zod validation errors
  if (err instanceof ZodError) {
    res.status(400).json({
      ...errorResponse('Validation failed', err.flatten().fieldErrors),
      code: 'VALIDATION_ERROR',
    });
    return;
  }

  // Prisma errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({
        ...errorResponse('A record with this value already exists'),
        code: 'CONFLICT',
      });
      return;
    }
    if (err.code === 'P2025') {
      res.status(404).json({
        ...errorResponse('Record not found'),
        code: 'NOT_FOUND',
      });
      return;
    }
    if (err.code === 'P2003') {
      res.status(400).json({
        ...errorResponse('Referenced record does not exist'),
        code: 'FOREIGN_KEY_VIOLATION',
      });
      return;
    }
  }

  // Unknown / programming errors — don't leak details in production
  logger.error('Unhandled error:', err);
  res.status(500).json({
    ...errorResponse(
      env.isDev() ? err.message : 'An unexpected error occurred. Please try again.'
    ),
    code: 'INTERNAL_SERVER_ERROR',
    ...(env.isDev() ? { stack: err.stack } : {}),
  });
}
