import { Router } from 'express';
import { patientRouter } from '../modules/patients/patient.routes';
import { appointmentRouter } from '../modules/appointments/appointment.routes';
import { consultationRouter } from '../modules/consultations/consultation.routes';
import { prescriptionRouter } from '../modules/prescriptions/prescription.routes';
import { masterRouter } from '../modules/masters/master.routes';
import { pdfRouter } from '../modules/pdf/pdf.routes';
import { auditRouter } from '../modules/audit/audit.routes';

export const router = Router();

// Mount all modules
router.use('/patients',      patientRouter);
router.use('/appointments',  appointmentRouter);
router.use('/consultations', consultationRouter);
router.use('/prescriptions', prescriptionRouter);
router.use('/masters',       masterRouter);
router.use('/pdf',           pdfRouter);
router.use('/audit',         auditRouter);

// API manifest
router.get('/', (_req, res) => {
  res.json({
    version: 'v1',
    endpoints: {
      patients:      '/api/v1/patients',
      appointments:  '/api/v1/appointments',
      consultations: '/api/v1/consultations',
      prescriptions: '/api/v1/prescriptions',
      masters:       '/api/v1/masters',
      pdf:           '/api/v1/pdf',
      audit:         '/api/v1/audit',
    },
  });
});
