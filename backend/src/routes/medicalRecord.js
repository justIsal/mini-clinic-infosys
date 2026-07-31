import express from 'express';
import {
  createMedicalRecord,
  getMedicalRecordsByPatient,
} from '../controllers/medicalRecordController.js';
import { validate } from '../middlewares/validate.js';
import { createMedicalRecordSchema } from '../validations/medicalRecordValidation.js';

const router = express.Router();

router.post('/', validate(createMedicalRecordSchema), createMedicalRecord);
router.get('/:patientId', getMedicalRecordsByPatient);

export default router;