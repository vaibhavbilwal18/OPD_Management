import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { successResponse } from '../../core/types/api.types';
import { openConsultation, completeConsultation } from './consultation.service';

export const openConsultationHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await openConsultation(req.params.appointmentId, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Consultation opened'));
});

export const completeConsultationHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await completeConsultation(req.params.appointmentId, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Consultation completed successfully'));
});
