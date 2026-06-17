import { AppointmentStatus } from '@prisma/client';
import { prisma } from '../../infrastructure/database/prisma.client';
import { BusinessRuleError, ForbiddenError, NotFoundError } from '../../core/errors/AppError';
import { createAuditLog } from '../../infrastructure/audit/audit.service';

/**
 * Opens a consultation for a given appointment.
 *
 * State machine:
 *   SCHEDULED → IN_PROGRESS (creates prescription)
 *   IN_PROGRESS → IN_PROGRESS (no-op on status, returns existing prescription)
 *   COMPLETED → throws 403
 */
export async function openConsultation(
  appointmentId: string,
  meta: { ipAddress?: string; userAgent?: string }
) {
  const appointment = await prisma.appointment.findFirst({
    where: { id: appointmentId, isDeleted: false },
    include: { prescription: true, patient: true, doctor: true },
  });

  if (!appointment) throw new NotFoundError('Appointment', appointmentId);

  if (appointment.status === AppointmentStatus.COMPLETED) {
    throw new ForbiddenError(
      'This appointment has been completed and cannot be reopened.'
    );
  }

  // Transition SCHEDULED → IN_PROGRESS
  if (appointment.status === AppointmentStatus.SCHEDULED) {
    await prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: AppointmentStatus.IN_PROGRESS },
    });

    await createAuditLog({
      tableName: 'appointments',
      recordId: appointmentId,
      action: 'OPEN',
      oldData: { status: 'SCHEDULED' },
      newData: { status: 'IN_PROGRESS' },
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
    });
  }

  // Create prescription if it doesn't exist yet
  let prescription = appointment.prescription;
  if (!prescription) {
    prescription = await prisma.prescription.create({
      data: { appointmentId },
    });

    await createAuditLog({
      tableName: 'prescriptions',
      recordId: prescription.id,
      action: 'CREATE',
      newData: { appointmentId },
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
    });
  }

  // Return the full consultation state
  return prisma.appointment.findUnique({
    where: { id: appointmentId },
    include: {
      patient: true,
      doctor: { select: { id: true, name: true, specialization: true, registrationNo: true } },
      prescription: {
        include: {
          vitals: { orderBy: { recordedAt: 'asc' } },
          symptoms: { orderBy: { createdAt: 'asc' } },
          diagnoses: { orderBy: { createdAt: 'asc' } },
          medicines: { orderBy: { sortOrder: 'asc' } },
          injections: { orderBy: { sortOrder: 'asc' } },
          labTests: { orderBy: { sortOrder: 'asc' } },
        },
      },
    },
  });
}

/**
 * Completes a consultation.
 *
 * Business rules enforced:
 *   1. Appointment must exist and be IN_PROGRESS
 *   2. Prescription must have ≥1 diagnosis
 *   3. Prescription must have ≥1 treatment (medicine OR injection OR lab test)
 *
 * Atomically in a single transaction:
 *   - Locks the prescription (is_locked = true)
 *   - Updates appointment status to COMPLETED
 */
export async function completeConsultation(
  appointmentId: string,
  meta: { ipAddress?: string; userAgent?: string }
) {
  const appointment = await prisma.appointment.findFirst({
    where: { id: appointmentId, isDeleted: false },
    include: {
      prescription: {
        include: {
          diagnoses: { select: { id: true } },
          medicines: { select: { id: true } },
          injections: { select: { id: true } },
          labTests: { select: { id: true } },
        },
      },
    },
  });

  if (!appointment) throw new NotFoundError('Appointment', appointmentId);

  if (appointment.status === AppointmentStatus.COMPLETED) {
    throw new ForbiddenError('This appointment has already been completed.');
  }

  if (appointment.status !== AppointmentStatus.IN_PROGRESS) {
    throw new BusinessRuleError(
      'Cannot complete an appointment that has not been opened for consultation.'
    );
  }

  if (!appointment.prescription) {
    throw new BusinessRuleError(
      'No prescription found for this appointment. Open the consultation first.'
    );
  }

  const { prescription } = appointment;

  // BR-5: At least one diagnosis
  if (prescription.diagnoses.length === 0) {
    throw new BusinessRuleError(
      'At least one diagnosis is required before completing the consultation.'
    );
  }

  // BR-6: At least one treatment item
  const hasTreatment =
    prescription.medicines.length > 0 ||
    prescription.injections.length > 0 ||
    prescription.labTests.length > 0;

  if (!hasTreatment) {
    throw new BusinessRuleError(
      'At least one treatment item (medicine, injection, or lab test) is required before completing the consultation.'
    );
  }

  // Atomic: lock prescription + complete appointment
  const [, updatedAppointment] = await prisma.$transaction([
    prisma.prescription.update({
      where: { id: prescription.id },
      data: { isLocked: true },
    }),
    prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: AppointmentStatus.COMPLETED },
      include: {
        patient: true,
        doctor: { select: { id: true, name: true, specialization: true, registrationNo: true } },
        prescription: {
          include: {
            vitals: { orderBy: { recordedAt: 'asc' } },
            symptoms: { orderBy: { createdAt: 'asc' } },
            diagnoses: { orderBy: { createdAt: 'asc' } },
            medicines: { orderBy: { sortOrder: 'asc' } },
            injections: { orderBy: { sortOrder: 'asc' } },
            labTests: { orderBy: { sortOrder: 'asc' } },
          },
        },
      },
    }),
  ]);

  await createAuditLog({
    tableName: 'appointments',
    recordId: appointmentId,
    action: 'COMPLETE',
    oldData: { status: 'IN_PROGRESS', isLocked: false },
    newData: { status: 'COMPLETED', isLocked: true },
    ipAddress: meta.ipAddress,
    userAgent: meta.userAgent,
  });

  return updatedAppointment;
}
