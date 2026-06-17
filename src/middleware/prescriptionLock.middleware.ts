import { Request, Response, NextFunction } from 'express';
import { prisma } from '../infrastructure/database/prisma.client';
import { ForbiddenError, NotFoundError } from '../core/errors/AppError';
import { asyncHandler } from './asyncHandler';

/**
 * Guards any prescription mutation endpoint.
 * Expects req.params.prescriptionId or req.params.appointmentId.
 * Throws 403 if the prescription is locked (appointment completed).
 */
export const prescriptionLockGuard = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    let prescription = null;

    if (req.params.prescriptionId) {
      prescription = await prisma.prescription.findUnique({
        where: { id: req.params.prescriptionId },
        select: { id: true, isLocked: true },
      });
      if (!prescription) throw new NotFoundError('Prescription', req.params.prescriptionId);
    } else if (req.params.appointmentId) {
      prescription = await prisma.prescription.findUnique({
        where: { appointmentId: req.params.appointmentId },
        select: { id: true, isLocked: true },
      });
      if (!prescription) throw new NotFoundError('Prescription for appointment', req.params.appointmentId);
    }

    if (prescription?.isLocked) {
      throw new ForbiddenError(
        'This consultation has been completed and the prescription is read-only. No further edits are allowed.'
      );
    }

    next();
  }
);
