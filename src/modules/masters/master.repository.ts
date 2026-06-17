import { prisma } from '../../infrastructure/database/prisma.client';

const searchWhere = (q?: string) =>
  q ? { name: { contains: q, mode: 'insensitive' as const }, isActive: true } : { isActive: true };

export const masterRepo = {
  vitalTypes: {
    search: (q?: string) =>
      prisma.vitalType.findMany({ where: searchWhere(q), orderBy: { name: 'asc' }, take: 20 }),
    findAll: () => prisma.vitalType.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    upsert: (name: string, defaultUnit?: string) =>
      prisma.vitalType.upsert({
        where: { name },
        update: {},
        create: { name, defaultUnit },
      }),
  },

  symptoms: {
    search: (q?: string) =>
      prisma.symptomMaster.findMany({ where: searchWhere(q), orderBy: { name: 'asc' }, take: 20 }),
    findAll: () => prisma.symptomMaster.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    upsert: (name: string, category?: string) =>
      prisma.symptomMaster.upsert({
        where: { name },
        update: {},
        create: { name, category },
      }),
  },

  diagnoses: {
    search: (q?: string) =>
      prisma.diagnosisMaster.findMany({ where: searchWhere(q), orderBy: { name: 'asc' }, take: 20 }),
    findAll: () => prisma.diagnosisMaster.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    upsert: (name: string) =>
      prisma.diagnosisMaster.upsert({
        where: { name },
        update: {},
        create: { name },
      }),
  },

  medicines: {
    search: (q?: string) =>
      prisma.medicineMaster.findMany({ where: searchWhere(q), orderBy: { name: 'asc' }, take: 20 }),
    findAll: () => prisma.medicineMaster.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    upsert: (name: string) =>
      prisma.medicineMaster.upsert({
        where: { name },
        update: {},
        create: { name },
      }),
  },

  injections: {
    search: (q?: string) =>
      prisma.injectionMaster.findMany({ where: searchWhere(q), orderBy: { name: 'asc' }, take: 20 }),
    findAll: () => prisma.injectionMaster.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    upsert: (name: string) =>
      prisma.injectionMaster.upsert({
        where: { name },
        update: {},
        create: { name },
      }),
  },

  labTests: {
    search: (q?: string) =>
      prisma.labTestMaster.findMany({ where: searchWhere(q), orderBy: { name: 'asc' }, take: 20 }),
    findAll: () => prisma.labTestMaster.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    upsert: (name: string) =>
      prisma.labTestMaster.upsert({
        where: { name },
        update: {},
        create: { name },
      }),
  },
};
