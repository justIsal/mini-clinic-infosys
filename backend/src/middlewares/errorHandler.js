import { env } from '../config/env.js';

const sendErrorDev = (err, req, res) => {
  return res.status(err.statusCode || 500).json({
    status: err.status || 'error',
    message: err.message,
    error: err,
    stack: err.stack,
    ...(err.validationErrors && { errors: err.validationErrors }),
  });
};

const sendErrorProd = (err, req, res) => {
  if (err.isOperational && err.statusCode < 500) {
    return res.status(err.statusCode).json({
      status: err.status || 'fail',
      message: err.message,
      ...(err.validationErrors && { errors: err.validationErrors }),
    });
  }

  console.error('💥 SERVER ERROR (Rahasia dari Client):', err);

  return res.status(500).json({
    status: 'error',
    message:
      'Layanan sedang tidak tersedia atau terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
  });
};

export const errorHandler = (err, req, res, next) => {
  let error = Object.assign(err, { name: err.name, code: err.code });

  error.statusCode = error.statusCode || 500;
  error.status = error.status || 'error';

  if (error.name === 'ZodError') {
    error.statusCode = 400;
    error.status = 'fail';
    error.message = 'Validasi data gagal';
    error.isOperational = true;
    error.validationErrors = error.issues.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
  }

  if (error.name === 'PrismaClientValidationError') {
    error.statusCode = 400;
    error.status = 'fail';
    error.message = 'Format data yang dikirim tidak sesuai dengan skema database.';
    error.isOperational = true;
  }

  if (error.code && typeof error.code === 'string' && error.code.startsWith('P')) {
    error.statusCode = 500;
    error.status = 'error';
    error.message = 'Terjadi kesalahan pada operasi database.';
    error.isOperational = false;

    switch (error.code) {
      case 'P2002':
        error.statusCode = 409;
        error.status = 'fail';
        error.message = `Data ${error.meta?.target || 'tersebut'} sudah digunakan.`;
        error.isOperational = true;
        break;
      case 'P2025':
        error.statusCode = 404;
        error.status = 'fail';
        error.message = 'Data yang diminta tidak ditemukan.';
        error.isOperational = true;
        break;
      case 'P2003':
        error.statusCode = 400;
        error.status = 'fail';
        error.message = 'Data ini tidak bisa dihapus karena masih terhubung dengan data lain.';
        error.isOperational = true;
        break;
      case 'P2023':
        error.statusCode = 400;
        error.status = 'fail';
        error.message = 'Format data tidak valid (misal: ID bukan UUID yang benar).';
        error.isOperational = true;
        break;
      case 'P1001':
      case 'P2024':
        error.statusCode = 503;
        error.status = 'error';
        error.message = 'Koneksi ke database gagal atau timeout.';
        break;
    }
  }

  if (!env.isProduction) {
    sendErrorDev(error, req, res);
  } else {
    sendErrorProd(error, req, res);
  }
};
