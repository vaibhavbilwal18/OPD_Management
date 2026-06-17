import { Router } from 'express';
import { openConsultationHandler, completeConsultationHandler } from './consultation.controller';

export const consultationRouter = Router();

// POST /api/v1/consultations/:appointmentId/open
consultationRouter.post('/:appointmentId/open', openConsultationHandler);

// POST /api/v1/consultations/:appointmentId/complete
consultationRouter.post('/:appointmentId/complete', completeConsultationHandler);
