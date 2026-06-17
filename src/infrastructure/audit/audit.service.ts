import { AuditAction } from '@prisma/client';
import { prisma } from '../database/prisma.client';
import { logger } from '../logger/logger';

interface AuditEntry {
  tableName: string;
  recordId: string;
  action: AuditAction;
  oldData?: unknown;
  newData?: unknown;
  performedBy?: string;
  ipAddress?: string;
  userAgent?: string;
}

export async function createAuditLog(entry: AuditEntry): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        tableName: entry.tableName,
        recordId: entry.recordId,
        action: entry.action,
        oldData: entry.oldData ? (entry.oldData as object) : undefined,
        newData: entry.newData ? (entry.newData as object) : undefined,
        performedBy: entry.performedBy,
        ipAddress: entry.ipAddress,
        userAgent: entry.userAgent,
      },
    });
  } catch (err) {
    // Audit failures must never break the main operation
    logger.error('Failed to write audit log:', err);
  }
}

export async function getAuditLogs(tableName: string, recordId: string) {
  return prisma.auditLog.findMany({
    where: { tableName, recordId },
    orderBy: { createdAt: 'desc' },
  });
}
