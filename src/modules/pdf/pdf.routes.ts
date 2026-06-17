import { Router } from 'express';
import { downloadPrescriptionPdf, getPrescriptionHtml } from './pdf.controller';

export const pdfRouter = Router();

pdfRouter.get('/:prescriptionId/download', downloadPrescriptionPdf);
pdfRouter.get('/:prescriptionId/html', getPrescriptionHtml);
