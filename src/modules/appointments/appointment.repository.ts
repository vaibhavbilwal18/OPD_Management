import { AppointmentStatus, Prisma } from '@prisma/client';
import { prisma } from '../../infrastructure/database/prisma.client';
import { paginationMeta } from '../../core/types/api.types';
import { AppointmentQuery } from './appointment.dto';

const appointmentInclude = {
  patient: {
    select: { id: true, name: true, age: true, gender: true, mobile: true, medicalHistory: true, allergies: true },
  },
  doctor: {
    select: { id: true, name: true, specialization: true, registrationNo: true },
  },
  prescription: {
    select: { id: true, isLocked: true },
  },
};

export async function findAllAppointments(query: AppointmentQuery) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const skip = (page - 1) * limit;

  const where: Prisma.AppointmentWhereInput = {
    isDeleted: false,
    ...(query.status ? { status: query.status as AppointmentStatus } : {}),
    ...(query.date
      ? {
          appointmentDate: {
            gte: new Date(`${query.date}T00:00:00.000Z`),
            lte: new Date(`${query.date}T23:59:59.999Z`),
          },
        }
      : {}),
    ...(query.search
      ? {
          patient: {
            name: { contains: query.search, mode: 'insensitive' },
          },
        }
      : {}),
  };

  const [appointments, total] = await Promise.all([
    prisma.appointment.findMany({
      where,
      include: appointmentInclude,
      skip,
      take: limit,
      orderBy: { [query.sortBy ?? 'appointmentDate']: query.sortOrder ?? 'asc' },
    }),
    prisma.appointment.count({ where }),
  ]);

  return { data: appointments, meta: paginationMeta(total, page, limit) };
}

export async function findAppointmentById(id: string) {
  return prisma.appointment.findFirst({
    where: { id, isDeleted: false },
    include: appointmentInclude,
  });
}

export async function updateAppointmentStatus(id: string, status: AppointmentStatus) {
  return prisma.appointment.update({
    where: { id },
    data: { status },
    include: appointmentInclude,
  });
}
