import { Router } from 'express';
import { prescriptionLockGuard } from '../../middleware/prescriptionLock.middleware';
import {
  getPrescriptionByAppointment,
  getPrescriptionById,
  saveVitals,
  saveSymptoms,
  saveDiagnoses,
  saveMedicines,
  saveInjections,
  saveLabTests,
  saveAdvice,
} from './prescription.controller';

export const prescriptionRouter = Router();

// Read — no lock guard needed
prescriptionRouter.get('/by-appointment/:appointmentId', getPrescriptionByAppointment);
prescriptionRouter.get('/:prescriptionId', getPrescriptionById);

// Mutations — all guarded by lock middleware
prescriptionRouter.put('/:prescriptionId/vitals',     prescriptionLockGuard, saveVitals);
prescriptionRouter.put('/:prescriptionId/symptoms',   prescriptionLockGuard, saveSymptoms);
prescriptionRouter.put('/:prescriptionId/diagnoses',  prescriptionLockGuard, saveDiagnoses);
prescriptionRouter.put('/:prescriptionId/medicines',  prescriptionLockGuard, saveMedicines);
prescriptionRouter.put('/:prescriptionId/injections', prescriptionLockGuard, saveInjections);
prescriptionRouter.put('/:prescriptionId/lab-tests',  prescriptionLockGuard, saveLabTests);
prescriptionRouter.put('/:prescriptionId/advice',     prescriptionLockGuard, saveAdvice);
