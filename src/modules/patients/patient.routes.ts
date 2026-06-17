import { Router } from 'express';
import { getPatients, getPatientById } from './patient.controller';

export const patientRouter = Router();

patientRouter.get('/', getPatients);
patientRouter.get('/:id', getPatientById);
