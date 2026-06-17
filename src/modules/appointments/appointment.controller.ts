import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { NotFoundError } from '../../core/errors/AppError';
import { successResponse } from '../../core/types/api.types';
import { appointmentQuerySchema } from './appointment.dto';
import * as repo from './appointment.repository';

export const getAppointments = asyncHandler(async (req: Request, res: Response) => {
  const query = appointmentQuerySchema.parse(req.query);
  const result = await repo.findAllAppointments(query);
  res.json(successResponse(result.data, undefined, result.meta));
});

export const getAppointmentById = asyncHandler(async (req: Request, res: Response) => {
  const appointment = await repo.findAppointmentById(req.params.id);
  if (!appointment) throw new NotFoundError('Appointment', req.params.id);
  res.json(successResponse(appointment));
});
