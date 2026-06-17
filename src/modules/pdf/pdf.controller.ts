import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { NotFoundError } from '../../core/errors/AppError';
import { prisma } from '../../infrastructure/database/prisma.client';
import { generatePrescriptionPdf, generatePrescriptionHtml } from '../../infrastructure/pdf/prescription.pdf';

export const downloadPrescriptionPdf = asyncHandler(async (req: Request, res: Response) => {
  const prescription = await prisma.prescription.findFirst({
    where: { id: req.params.prescriptionId },
    include: {
      appointment: {
        include: {
          patient: true,
          doctor: { select: { id: true, name: true, specialization: true, registrationNo: true } },
        },
      },
      vitals: { orderBy: { recordedAt: 'asc' } },
      symptoms: { orderBy: { createdAt: 'asc' } },
      diagnoses: { orderBy: { createdAt: 'asc' } },
      medicines: { orderBy: { sortOrder: 'asc' } },
      injections: { orderBy: { sortOrder: 'asc' } },
      labTests: { orderBy: { sortOrder: 'asc' } },
    },
  });

  if (!prescription) throw new NotFoundError('Prescription', req.params.prescriptionId);

  const pdfBuffer = await generatePrescriptionPdf(prescription as Parameters<typeof generatePrescriptionPdf>[0]);

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="prescription-${prescription.id}.pdf"`);
  res.setHeader('Content-Length', pdfBuffer.length);
  res.end(pdfBuffer);
});

export const getPrescriptionHtml = asyncHandler(async (req: Request, res: Response) => {
  const prescription = await prisma.prescription.findFirst({
    where: { id: req.params.prescriptionId },
    include: {
      appointment: {
        include: {
          patient: true,
          doctor: { select: { id: true, name: true, specialization: true, registrationNo: true } },
        },
      },
      vitals: { orderBy: { recordedAt: 'asc' } },
      symptoms: { orderBy: { createdAt: 'asc' } },
      diagnoses: { orderBy: { createdAt: 'asc' } },
      medicines: { orderBy: { sortOrder: 'asc' } },
      injections: { orderBy: { sortOrder: 'asc' } },
      labTests: { orderBy: { sortOrder: 'asc' } },
    },
  });

  if (!prescription) throw new NotFoundError('Prescription', req.params.prescriptionId);

  const html = generatePrescriptionHtml(prescription as Parameters<typeof generatePrescriptionHtml>[0]);
  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});
