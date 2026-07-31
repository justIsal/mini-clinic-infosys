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

const router = express.Router();

router.get('/', getTodayQueues);

router.post('/', validate(createRegistrationSchema), createRegistration);

router.put('/:id/call', callQueue);

router.put('/:id/status', validate(updateQueueStatusSchema), updateQueueStatus);

export default router;