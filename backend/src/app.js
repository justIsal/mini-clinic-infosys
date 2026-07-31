import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoute.js';
import { errorHandler } from './middlewares/errorHandler.js';
dotenv.config();

const app = express();

app.use(helmet()); 
app.use(morgan('dev')); 
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to Mini Clinic Infosys API'
  });
});

app.use('/api/v1/users', userRoutes);


app.use((req, res, next) => {
  res.status(404).json({
    status: 'fail',
    message: `Route ${req.originalUrl} tidak ditemukan di server ini!`,
  });
});
app.use(errorHandler);
export default app;