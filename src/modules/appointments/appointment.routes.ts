import { Router } from 'express';
import { getAppointments, getAppointmentById } from './appointment.controller';

export const appointmentRouter = Router();

appointmentRouter.get('/', getAppointments);
appointmentRouter.get('/:id', getAppointmentById);
