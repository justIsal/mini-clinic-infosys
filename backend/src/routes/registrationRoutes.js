import express from 'express';
import {
  getAllRegistrations,
  createRegistration,
  updateRegistration,
  getRegistrationById,
} from '../controllers/registrationController.js';
import { validate } from '../middlewares/validate.js';
import { createRegistrationSchema, updateRegistrationSchema } from '../validations/registrationValidation.js';

const router = express.Router();

router.get('/', getAllRegistrations);
router.get('/:id', getRegistrationById);
router.post('/', validate(createRegistrationSchema), createRegistration);
router.put('/:id', validate(updateRegistrationSchema), updateRegistration);

export default router;