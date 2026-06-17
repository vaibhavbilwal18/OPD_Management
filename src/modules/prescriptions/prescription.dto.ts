import { z } from 'zod';

// ── Vital ──
export const upsertVitalSchema = z.object({
  vitals: z.array(
    z.object({
      id: z.string().uuid().optional(),
      vitalTypeId: z.string().uuid().optional().nullable(),
      vitalName: z.string().min(1, 'Vital name is required'),
      value: z.string().min(1, 'Value is required'),
      unit: z.string().optional().nullable(),
      notes: z.string().optional().nullable(),
    })
  ).min(0),
});

// ── Symptom ──
export const upsertSymptomSchema = z.object({
  symptoms: z.array(
    z.object({
      id: z.string().uuid().optional(),
      symptomId: z.string().uuid().optional().nullable(),
      symptomName: z.string().min(1, 'Symptom name is required'),
      duration: z.string().optional().nullable(),
      severity: z.enum(['MILD', 'MODERATE', 'SEVERE']).optional().nullable(),
      notes: z.string().optional().nullable(),
    })
  ).min(0),
});

// ── Diagnosis ──
export const upsertDiagnosisSchema = z.object({
  diagnoses: z.array(
    z.object({
      id: z.string().uuid().optional(),
      diagnosisId: z.string().uuid().optional().nullable(),
      diagnosisName: z.string().min(1, 'Diagnosis name is required'),
      notes: z.string().optional().nullable(),
    })
  ).min(0),
});

// ── Medicine ──
export const upsertMedicineSchema = z.object({
  medicines: z.array(
    z.object({
      id: z.string().uuid().optional(),
      medicineId: z.string().uuid().optional().nullable(),
      medicineName: z.string().min(1, 'Medicine name is required'),
      dosage: z.string().min(1, 'Dosage is required'),
      frequency: z.enum(['ONCE_DAILY', 'TWICE_DAILY', 'THRICE_DAILY', 'FOUR_TIMES_DAILY', 'AS_NEEDED', 'WEEKLY', 'MONTHLY']),
      duration: z.string().min(1, 'Duration is required'),
      route: z.enum(['ORAL', 'IV', 'IM', 'SC', 'TOPICAL', 'INHALATION', 'SUBLINGUAL', 'RECTAL', 'NASAL']),
      foodRelation: z.enum(['BEFORE_FOOD', 'AFTER_FOOD', 'WITH_FOOD', 'NOT_APPLICABLE']),
      notes: z.string().optional().nullable(),
      sortOrder: z.number().int().default(0),
    })
  ).min(0),
});

// ── Injection ──
export const upsertInjectionSchema = z.object({
  injections: z.array(
    z.object({
      id: z.string().uuid().optional(),
      injectionId: z.string().uuid().optional().nullable(),
      injectionName: z.string().min(1, 'Injection name is required'),
      dose: z.string().min(1, 'Dose is required'),
      route: z.enum(['ORAL', 'IV', 'IM', 'SC', 'TOPICAL', 'INHALATION', 'SUBLINGUAL', 'RECTAL', 'NASAL']),
      frequency: z.enum(['ONCE_DAILY', 'TWICE_DAILY', 'THRICE_DAILY', 'FOUR_TIMES_DAILY', 'AS_NEEDED', 'WEEKLY', 'MONTHLY']),
      notes: z.string().optional().nullable(),
      sortOrder: z.number().int().default(0),
    })
  ).min(0),
});

// ── Lab Test ──
export const upsertLabTestSchema = z.object({
  labTests: z.array(
    z.object({
      id: z.string().uuid().optional(),
      labTestId: z.string().uuid().optional().nullable(),
      testName: z.string().min(1, 'Test name is required'),
      priority: z.enum(['ROUTINE', 'URGENT', 'STAT']),
      notes: z.string().optional().nullable(),
      sortOrder: z.number().int().default(0),
    })
  ).min(0),
});

// ── Advice ──
export const updateAdviceSchema = z.object({
  advice: z.string().nullable().optional(),
});

export type UpsertVitalDto = z.infer<typeof upsertVitalSchema>;
export type UpsertSymptomDto = z.infer<typeof upsertSymptomSchema>;
export type UpsertDiagnosisDto = z.infer<typeof upsertDiagnosisSchema>;
export type UpsertMedicineDto = z.infer<typeof upsertMedicineSchema>;
export type UpsertInjectionDto = z.infer<typeof upsertInjectionSchema>;
export type UpsertLabTestDto = z.infer<typeof upsertLabTestSchema>;
export type UpdateAdviceDto = z.infer<typeof updateAdviceSchema>;
