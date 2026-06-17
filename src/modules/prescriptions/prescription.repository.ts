import { prisma } from '../../infrastructure/database/prisma.client';

const FULL_PRESCRIPTION_INCLUDE = {
  appointment: {
    include: {
      patient: true,
      doctor: { select: { id: true, name: true, specialization: true, registrationNo: true } },
    },
  },
  vitals: { orderBy: { recordedAt: 'asc' as const } },
  symptoms: { orderBy: { createdAt: 'asc' as const } },
  diagnoses: { orderBy: { createdAt: 'asc' as const } },
  medicines: { orderBy: { sortOrder: 'asc' as const } },
  injections: { orderBy: { sortOrder: 'asc' as const } },
  labTests: { orderBy: { sortOrder: 'asc' as const } },
};

export async function findPrescriptionByAppointmentId(appointmentId: string) {
  return prisma.prescription.findUnique({
    where: { appointmentId },
    include: FULL_PRESCRIPTION_INCLUDE,
  });
}

export async function findPrescriptionById(id: string) {
  return prisma.prescription.findUnique({
    where: { id },
    include: FULL_PRESCRIPTION_INCLUDE,
  });
}

export async function createPrescription(appointmentId: string) {
  return prisma.prescription.create({
    data: { appointmentId },
    include: FULL_PRESCRIPTION_INCLUDE,
  });
}

// ── Vitals: replace all ──
export async function upsertVitals(
  prescriptionId: string,
  vitals: Array<{
    id?: string;
    vitalTypeId?: string | null;
    vitalName: string;
    value: string;
    unit?: string | null;
    notes?: string | null;
  }>
) {
  return prisma.$transaction(async (tx) => {
    await tx.prescriptionVital.deleteMany({ where: { prescriptionId } });
    if (vitals.length > 0) {
      await tx.prescriptionVital.createMany({
        data: vitals.map((v) => ({ ...v, prescriptionId })),
      });
    }
    return tx.prescriptionVital.findMany({
      where: { prescriptionId },
      orderBy: { recordedAt: 'asc' },
    });
  });
}

// ── Symptoms: replace all ──
export async function upsertSymptoms(
  prescriptionId: string,
  symptoms: Array<{
    symptomId?: string | null;
    symptomName: string;
    duration?: string | null;
    severity?: 'MILD' | 'MODERATE' | 'SEVERE' | null;
    notes?: string | null;
  }>
) {
  return prisma.$transaction(async (tx) => {
    await tx.prescriptionSymptom.deleteMany({ where: { prescriptionId } });
    if (symptoms.length > 0) {
      await tx.prescriptionSymptom.createMany({
        data: symptoms.map((s) => ({ ...s, prescriptionId })),
      });
    }
    return tx.prescriptionSymptom.findMany({
      where: { prescriptionId },
      orderBy: { createdAt: 'asc' },
    });
  });
}

// ── Diagnoses: replace all ──
export async function upsertDiagnoses(
  prescriptionId: string,
  diagnoses: Array<{
    diagnosisId?: string | null;
    diagnosisName: string;
    notes?: string | null;
  }>
) {
  return prisma.$transaction(async (tx) => {
    await tx.prescriptionDiagnosis.deleteMany({ where: { prescriptionId } });
    if (diagnoses.length > 0) {
      await tx.prescriptionDiagnosis.createMany({
        data: diagnoses.map((d) => ({ ...d, prescriptionId })),
      });
    }
    return tx.prescriptionDiagnosis.findMany({
      where: { prescriptionId },
      orderBy: { createdAt: 'asc' },
    });
  });
}

// ── Medicines: replace all ──
export async function upsertMedicines(
  prescriptionId: string,
  medicines: Array<{
    medicineId?: string | null;
    medicineName: string;
    dosage: string;
    frequency: 'ONCE_DAILY' | 'TWICE_DAILY' | 'THRICE_DAILY' | 'FOUR_TIMES_DAILY' | 'AS_NEEDED' | 'WEEKLY' | 'MONTHLY';
    duration: string;
    route: 'ORAL' | 'IV' | 'IM' | 'SC' | 'TOPICAL' | 'INHALATION' | 'SUBLINGUAL' | 'RECTAL' | 'NASAL';
    foodRelation: 'BEFORE_FOOD' | 'AFTER_FOOD' | 'WITH_FOOD' | 'NOT_APPLICABLE';
    notes?: string | null;
    sortOrder?: number;
  }>
) {
  return prisma.$transaction(async (tx) => {
    await tx.prescriptionMedicine.deleteMany({ where: { prescriptionId } });
    if (medicines.length > 0) {
      await tx.prescriptionMedicine.createMany({
        data: medicines.map((m, i) => ({ ...m, prescriptionId, sortOrder: m.sortOrder ?? i })),
      });
    }
    return tx.prescriptionMedicine.findMany({
      where: { prescriptionId },
      orderBy: { sortOrder: 'asc' },
    });
  });
}

// ── Injections: replace all ──
export async function upsertInjections(
  prescriptionId: string,
  injections: Array<{
    injectionId?: string | null;
    injectionName: string;
    dose: string;
    route: 'ORAL' | 'IV' | 'IM' | 'SC' | 'TOPICAL' | 'INHALATION' | 'SUBLINGUAL' | 'RECTAL' | 'NASAL';
    frequency: 'ONCE_DAILY' | 'TWICE_DAILY' | 'THRICE_DAILY' | 'FOUR_TIMES_DAILY' | 'AS_NEEDED' | 'WEEKLY' | 'MONTHLY';
    notes?: string | null;
    sortOrder?: number;
  }>
) {
  return prisma.$transaction(async (tx) => {
    await tx.prescriptionInjection.deleteMany({ where: { prescriptionId } });
    if (injections.length > 0) {
      await tx.prescriptionInjection.createMany({
        data: injections.map((inj, i) => ({ ...inj, prescriptionId, sortOrder: inj.sortOrder ?? i })),
      });
    }
    return tx.prescriptionInjection.findMany({
      where: { prescriptionId },
      orderBy: { sortOrder: 'asc' },
    });
  });
}

// ── Lab Tests: replace all ──
export async function upsertLabTests(
  prescriptionId: string,
  labTests: Array<{
    labTestId?: string | null;
    testName: string;
    priority: 'ROUTINE' | 'URGENT' | 'STAT';
    notes?: string | null;
    sortOrder?: number;
  }>
) {
  return prisma.$transaction(async (tx) => {
    await tx.prescriptionLabTest.deleteMany({ where: { prescriptionId } });
    if (labTests.length > 0) {
      await tx.prescriptionLabTest.createMany({
        data: labTests.map((lt, i) => ({ ...lt, prescriptionId, sortOrder: lt.sortOrder ?? i })),
      });
    }
    return tx.prescriptionLabTest.findMany({
      where: { prescriptionId },
      orderBy: { sortOrder: 'asc' },
    });
  });
}

// ── Advice ──
export async function updateAdvice(prescriptionId: string, advice: string | null | undefined) {
  return prisma.prescription.update({
    where: { id: prescriptionId },
    data: { advice: advice ?? null },
  });
}

// ── Lock prescription (complete consultation) ──
export async function lockPrescription(prescriptionId: string) {
  return prisma.prescription.update({
    where: { id: prescriptionId },
    data: { isLocked: true },
    include: FULL_PRESCRIPTION_INCLUDE,
  });
}
