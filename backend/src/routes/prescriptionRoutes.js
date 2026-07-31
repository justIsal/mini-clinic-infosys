import express from 'express';
import {
  createPrescription,
  getPrescriptionById,
} from '../controllers/prescriptionController.js';
import { validate } from '../middlewares/validate.js';
import { createPrescriptionSchema } from '../validations/prescriptionValidation.js';

const router = express.Router();

router.post('/', validate(createPrescriptionSchema), createPrescription);
router.get('/:id', getPrescriptionById);

export default router;