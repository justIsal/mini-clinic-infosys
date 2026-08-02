import express from 'express';
import {
  createMedicalRecord,
  getMedicalRecordsByPatient,
  getMedicalRecordById,
  getAllMedicalRecords,
} from '../controllers/medicalRecordController.js';
import { validate } from '../middlewares/validate.js';
import { createMedicalRecordSchema } from '../validations/medicalRecordValidation.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAllMedicalRecords);
router.post('/', protect, validate(createMedicalRecordSchema), createMedicalRecord);
router.get('/patient/:patientId', protect, getMedicalRecordsByPatient);
router.get('/:id', protect, getMedicalRecordById);

export default router;
