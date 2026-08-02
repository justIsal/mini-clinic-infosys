import express from 'express';
import {
  getTodayQueues,
  createQueue,
  callQueue,
  updateQueueStatus,
} from '../controllers/queueController.js';
import { validate } from '../middlewares/validate.js';
import { updateQueueStatusSchema } from '../validations/queueValidation.js';
import { createRegistrationSchema } from '../validations/registrationValidation.js';
import { createRegistration } from '../controllers/registrationController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getTodayQueues);

router.post('/', protect, createQueue);

router.put('/:id/call', protect, callQueue);

router.put('/:id/status', protect, validate(updateQueueStatusSchema), updateQueueStatus);

export default router;
