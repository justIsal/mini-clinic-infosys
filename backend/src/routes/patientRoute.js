import express from 'express';
import {
  getAllPatients,
  createPatient,
  getPatientById,
  deletePatient,
  updatePatient,
} from '../controllers/patientController.js';
import { validate } from '../middlewares/validate.js';
import { createPatientSchema, updatePatientSchema } from '../validations/patientValidation.js';
const router = express.Router();

router.get('/', getAllPatients);

router.get('/:id', getPatientById);

router.post('/', validate(createPatientSchema), createPatient);

router.put('/:id', validate(updatePatientSchema), updatePatient);

router.delete('/:id', deletePatient);

export default router;
