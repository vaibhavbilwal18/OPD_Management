import { Router } from 'express';
import { getAuditLogsHandler } from './audit.controller';

export const auditRouter = Router();

auditRouter.get('/:tableName/:recordId', getAuditLogsHandler);
