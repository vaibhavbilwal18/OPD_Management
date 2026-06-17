import { prisma } from '../../infrastructure/database/prisma.client';
import { PaginationQuery, paginationMeta } from '../../core/types/api.types';

export async function findAllPatients(query: PaginationQuery) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const skip = (page - 1) * limit;

  const where = {
    isDeleted: false,
    ...(query.search
      ? {
          OR: [
            { name: { contains: query.search, mode: 'insensitive' as const } },
            { mobile: { contains: query.search } },
          ],
        }
      : {}),
  };

  const [patients, total] = await Promise.all([
    prisma.patient.findMany({ where, skip, take: limit, orderBy: { name: 'asc' } }),
    prisma.patient.count({ where }),
  ]);

  return { data: patients, meta: paginationMeta(total, page, limit) };
}

export async function findPatientById(id: string) {
  return prisma.patient.findFirst({ where: { id, isDeleted: false } });
}
