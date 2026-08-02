import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoute.js';
import authRoutes from './routes/authRoute.js';
import patientRoutes from './routes/patientRoute.js';
import medicalRecordRoutes from './routes/medicalRecord.js';
import queueRoutes from './routes/queueRoutes.js';
import registrationRoutes from './routes/registrationRoutes.js';
import prescriptionRoutes from './routes/prescriptionRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import cookieParser from 'cookie-parser';
import { errorResponse, successResponse } from './utils/response.js';
dotenv.config();

const app = express();

app.use(cookieParser());
app.use(helmet());
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  successResponse(res, 200, 'Welcome to Mini Clinic Infosys API', null);
});

import dashboardRoutes from './routes/dashboardRoutes.js';

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/patients', patientRoutes);
app.use('/api/v1/registrations', registrationRoutes);
app.use('/api/v1/queues', queueRoutes);
app.use('/api/v1/medical-records', medicalRecordRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/prescriptions', prescriptionRoutes);

app.use((req, res, next) => {
  errorResponse(
    res,
    404,
    `Route ${req.originalUrl} tidak ditemukan di server ini!`,
    null
  );
});
app.use(errorHandler);
export default app;