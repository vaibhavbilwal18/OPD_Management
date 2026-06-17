import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { NotFoundError } from '../../core/errors/AppError';
import { successResponse } from '../../core/types/api.types';
import * as repo from './patient.repository';

export const getPatients = asyncHandler(async (req: Request, res: Response) => {
  const result = await repo.findAllPatients({
    page: req.query.page ? Number(req.query.page) : 1,
    limit: req.query.limit ? Number(req.query.limit) : 20,
    search: req.query.search as string | undefined,
  });
  res.json(successResponse(result.data, undefined, result.meta));
});

export const getPatientById = asyncHandler(async (req: Request, res: Response) => {
  const patient = await repo.findPatientById(req.params.id);
  if (!patient) throw new NotFoundError('Patient', req.params.id);
  res.json(successResponse(patient));
});
