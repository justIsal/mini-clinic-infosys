import express from 'express';
import {
  getAllUsers,
  createUser,
  getUserById,
  deleteUser,
  updateUser,
} from '../controllers/userController.js';
import { validate } from '../middlewares/validate.js';
import { createUserSchema, updateUserSchema } from '../validations/userValidation.js';

const router = express.Router();

router.get('/', getAllUsers);

router.get('/:id', getUserById);

router.post('/', validate(createUserSchema), createUser);

router.put('/:id', validate(updateUserSchema), updateUser);

router.delete('/:id', deleteUser);

export default router;
