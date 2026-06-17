import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { NotFoundError } from '../../core/errors/AppError';
import { successResponse } from '../../core/types/api.types';
import { createAuditLog } from '../../infrastructure/audit/audit.service';
import {
  upsertVitalSchema,
  upsertSymptomSchema,
  upsertDiagnosisSchema,
  upsertMedicineSchema,
  upsertInjectionSchema,
  upsertLabTestSchema,
  updateAdviceSchema,
} from './prescription.dto';
import * as repo from './prescription.repository';

export const getPrescriptionByAppointment = asyncHandler(async (req: Request, res: Response) => {
  const prescription = await repo.findPrescriptionByAppointmentId(req.params.appointmentId);
  if (!prescription) throw new NotFoundError('Prescription for appointment', req.params.appointmentId);
  res.json(successResponse(prescription));
});

export const getPrescriptionById = asyncHandler(async (req: Request, res: Response) => {
  const prescription = await repo.findPrescriptionById(req.params.prescriptionId);
  if (!prescription) throw new NotFoundError('Prescription', req.params.prescriptionId);
  res.json(successResponse(prescription));
});

export const saveVitals = asyncHandler(async (req: Request, res: Response) => {
  const { vitals } = upsertVitalSchema.parse(req.body);
  const result = await repo.upsertVitals(req.params.prescriptionId, vitals);
  await createAuditLog({
    tableName: 'prescription_vitals',
    recordId: req.params.prescriptionId,
    action: 'UPDATE',
    newData: vitals,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Vitals saved'));
});

export const saveSymptoms = asyncHandler(async (req: Request, res: Response) => {
  const { symptoms } = upsertSymptomSchema.parse(req.body);
  const result = await repo.upsertSymptoms(req.params.prescriptionId, symptoms);
  await createAuditLog({
    tableName: 'prescription_symptoms',
    recordId: req.params.prescriptionId,
    action: 'UPDATE',
    newData: symptoms,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Symptoms saved'));
});

export const saveDiagnoses = asyncHandler(async (req: Request, res: Response) => {
  const { diagnoses } = upsertDiagnosisSchema.parse(req.body);
  const result = await repo.upsertDiagnoses(req.params.prescriptionId, diagnoses);
  await createAuditLog({
    tableName: 'prescription_diagnoses',
    recordId: req.params.prescriptionId,
    action: 'UPDATE',
    newData: diagnoses,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Diagnoses saved'));
});

export const saveMedicines = asyncHandler(async (req: Request, res: Response) => {
  const { medicines } = upsertMedicineSchema.parse(req.body);
  const result = await repo.upsertMedicines(req.params.prescriptionId, medicines);
  await createAuditLog({
    tableName: 'prescription_medicines',
    recordId: req.params.prescriptionId,
    action: 'UPDATE',
    newData: medicines,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Medicines saved'));
});

export const saveInjections = asyncHandler(async (req: Request, res: Response) => {
  const { injections } = upsertInjectionSchema.parse(req.body);
  const result = await repo.upsertInjections(req.params.prescriptionId, injections);
  await createAuditLog({
    tableName: 'prescription_injections',
    recordId: req.params.prescriptionId,
    action: 'UPDATE',
    newData: injections,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Injections saved'));
});

export const saveLabTests = asyncHandler(async (req: Request, res: Response) => {
  const { labTests } = upsertLabTestSchema.parse(req.body);
  const result = await repo.upsertLabTests(req.params.prescriptionId, labTests);
  await createAuditLog({
    tableName: 'prescription_lab_tests',
    recordId: req.params.prescriptionId,
    action: 'UPDATE',
    newData: labTests,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  res.json(successResponse(result, 'Lab tests saved'));
});

export const saveAdvice = asyncHandler(async (req: Request, res: Response) => {
  const { advice } = updateAdviceSchema.parse(req.body);
  const result = await repo.updateAdvice(req.params.prescriptionId, advice);
  res.json(successResponse(result, 'Advice saved'));
});
