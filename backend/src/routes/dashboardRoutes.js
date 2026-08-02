import express from 'express';
import { getAdminDashboardStats } from '../controllers/dashboardController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/admin', restrictTo('Administrator', 'Petugas'), getAdminDashboardStats);

export default router;
