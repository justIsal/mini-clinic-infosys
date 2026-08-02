import express from 'express';
import {
  getAllRegistrations,
  createRegistration,
  updateRegistration,
  getRegistrationById,
} from '../controllers/registrationController.js';
import { validate } from '../middlewares/validate.js';
import {
  createRegistrationSchema,
  updateRegistrationSchema,
} from '../validations/registrationValidation.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAllRegistrations);
router.get('/:id', protect, getRegistrationById);
router.post('/', protect, validate(createRegistrationSchema), createRegistration);
router.put('/:id', protect, validate(updateRegistrationSchema), updateRegistration);

export default router;
