import { prisma } from '../../infrastructure/database/prisma.client';

export async function findDefaultDoctor() {
  return prisma.doctor.findFirst({ where: { isDeleted: false } });
}

export async function findDoctorById(id: string) {
  return prisma.doctor.findFirst({ where: { id, isDeleted: false } });
}

export async function findAllDoctors() {
  return prisma.doctor.findMany({ where: { isDeleted: false }, orderBy: { name: 'asc' } });
}
