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
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAllUsers);

router.get('/:id', protect, getUserById);

router.post('/', protect, validate(createUserSchema), createUser);

router.put('/:id', protect, validate(updateUserSchema), updateUser);

router.delete('/:id', protect, deleteUser);

export default router;
