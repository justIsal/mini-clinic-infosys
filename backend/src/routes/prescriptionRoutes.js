import express from 'express';
import { createPrescription, getPrescriptionById } from '../controllers/prescriptionController.js';
import { validate } from '../middlewares/validate.js';
import { createPrescriptionSchema } from '../validations/prescriptionValidation.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', protect, validate(createPrescriptionSchema), createPrescription);
router.get('/:id', protect, getPrescriptionById);

export default router;
