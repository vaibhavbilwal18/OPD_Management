import { z } from 'zod';

export const appointmentQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED']).optional(),
  search: z.string().optional(),
  date: z.string().optional(),
  sortBy: z.enum(['appointmentDate', 'createdAt']).default('appointmentDate'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

export type AppointmentQuery = z.infer<typeof appointmentQuerySchema>;
