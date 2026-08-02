import express from 'express';
import {
  createMedicalRecord,
  getMedicalRecordsByPatient,
} from '../controllers/medicalRecordController.js';
import { validate } from '../middlewares/validate.js';
import { createMedicalRecordSchema } from '../validations/medicalRecordValidation.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', protect, validate(createMedicalRecordSchema), createMedicalRecord);
router.get('/:patientId', protect, getMedicalRecordsByPatient);

export default router;
