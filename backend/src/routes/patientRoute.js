import express from 'express';
import {
  getAllPatients,
  getPatientsByDoctorId,
  createPatient,
  getPatientById,
  deletePatient,
  updatePatient,
} from '../controllers/patientController.js';
import { validate } from '../middlewares/validate.js';
import { createPatientSchema, updatePatientSchema } from '../validations/patientValidation.js';
import { protect } from '../middlewares/authMiddleware.js';
const router = express.Router();

router.get('/', protect, getAllPatients);

router.get('/doctor/:doctorId', protect, getPatientsByDoctorId);

router.get('/:id', protect, getPatientById);

router.post('/', protect, validate(createPatientSchema), createPatient);

router.put('/:id', protect, validate(updatePatientSchema), updatePatient);

router.delete('/:id', protect, deletePatient);

export default router;
