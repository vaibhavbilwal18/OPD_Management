import { Router } from 'express';
import {
  getVitalTypes, getAllVitalTypes,
  getSymptoms, getAllSymptoms,
  getDiagnoses, getAllDiagnoses,
  getMedicines, getAllMedicines,
  getInjections, getAllInjections,
  getLabTests, getAllLabTests,
} from './master.controller';

export const masterRouter = Router();

// Search endpoints (autocomplete — ?q=query)
masterRouter.get('/vital-types/search',  getVitalTypes);
masterRouter.get('/symptoms/search',     getSymptoms);
masterRouter.get('/diagnoses/search',    getDiagnoses);
masterRouter.get('/medicines/search',    getMedicines);
masterRouter.get('/injections/search',   getInjections);
masterRouter.get('/lab-tests/search',    getLabTests);

// Full list endpoints
masterRouter.get('/vital-types',  getAllVitalTypes);
masterRouter.get('/symptoms',     getAllSymptoms);
masterRouter.get('/diagnoses',    getAllDiagnoses);
masterRouter.get('/medicines',    getAllMedicines);
masterRouter.get('/injections',   getAllInjections);
masterRouter.get('/lab-tests',    getAllLabTests);
