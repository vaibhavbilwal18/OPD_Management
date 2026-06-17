import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { successResponse } from '../../core/types/api.types';
import { masterRepo } from './master.repository';

const q = (req: Request) => req.query.q as string | undefined;

export const getVitalTypes    = asyncHandler(async (req, res) => res.json(successResponse(await masterRepo.vitalTypes.search(q(req)))));
export const getSymptoms      = asyncHandler(async (req, res) => res.json(successResponse(await masterRepo.symptoms.search(q(req)))));
export const getDiagnoses     = asyncHandler(async (req, res) => res.json(successResponse(await masterRepo.diagnoses.search(q(req)))));
export const getMedicines     = asyncHandler(async (req, res) => res.json(successResponse(await masterRepo.medicines.search(q(req)))));
export const getInjections    = asyncHandler(async (req, res) => res.json(successResponse(await masterRepo.injections.search(q(req)))));
export const getLabTests      = asyncHandler(async (req, res) => res.json(successResponse(await masterRepo.labTests.search(q(req)))));

export const getAllVitalTypes  = asyncHandler(async (_req, res) => res.json(successResponse(await masterRepo.vitalTypes.findAll())));
export const getAllSymptoms    = asyncHandler(async (_req, res) => res.json(successResponse(await masterRepo.symptoms.findAll())));
export const getAllDiagnoses   = asyncHandler(async (_req, res) => res.json(successResponse(await masterRepo.diagnoses.findAll())));
export const getAllMedicines   = asyncHandler(async (_req, res) => res.json(successResponse(await masterRepo.medicines.findAll())));
export const getAllInjections  = asyncHandler(async (_req, res) => res.json(successResponse(await masterRepo.injections.findAll())));
export const getAllLabTests    = asyncHandler(async (_req, res) => res.json(successResponse(await masterRepo.labTests.findAll())));
