import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { successResponse } from '../../core/types/api.types';
import { getAuditLogs } from '../../infrastructure/audit/audit.service';

export const getAuditLogsHandler = asyncHandler(async (req: Request, res: Response) => {
  const { tableName, recordId } = req.params;
  const logs = await getAuditLogs(tableName, recordId);
  res.json(successResponse(logs));
});
