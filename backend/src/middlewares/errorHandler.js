import { env } from '../config/env.js';
import { errorResponse } from '../utils/response.js';

const sendErrorDev = (err, req, res) => {
  const devDetails = {
    error: err,
    stack: err.stack,
    ...(err.validationErrors && { validation: err.validationErrors }),
  };

  return errorResponse(res, err.statusCode || 500, err.message, devDetails);
};

const sendErrorProd = (err, req, res) => {
  if (err.isOperational && err.statusCode < 500) {
    return errorResponse(
      res, 
      err.statusCode, 
      err.message, 
      err.validationErrors || null 
    );
  }

  console.error('💥 SERVER ERROR (Rahasia dari Client):', err);

  return errorResponse(
    res, 
    500, 
    'Layanan sedang tidak tersedia atau terjadi kesalahan pada server. Silakan coba beberapa saat lagi.'
  );
};

export const errorHandler = (err, req, res, next) => {
  let error = Object.assign(err, { name: err.name, code: err.code });

  error.statusCode = error.statusCode || 500;

  if (error.name === 'ZodError') {
    error.statusCode = 400;
    error.message = 'Validation Error';
    error.isOperational = true;
    error.validationErrors = {};
    error.issues.forEach((e) => {
      const fieldName = e.path[e.path.length - 1] || e.path.join('.');
      error.validationErrors[fieldName] = e.message;
    });
  }

  if (error.name === 'PrismaClientValidationError') {
    error.statusCode = 400;
    error.message = 'Format data yang dikirim tidak sesuai dengan skema database.';
    error.isOperational = true;
  }

  // if (error.code && typeof error.code === 'string' && error.code.startsWith('P')) {
  //   error.statusCode = 500;
  //   error.message = 'Terjadi kesalahan pada operasi database.';
  //   error.isOperational = false;

  //   switch (error.code) {
  //     case 'P2002':
  //       error.statusCode = 409;
  //       error.message = `Data ${error.meta?.target || 'tersebut'} sudah digunakan.`;
  //       error.isOperational = true;
  //       break;
  //     case 'P2025':
  //       error.statusCode = 404;
  //       error.message = 'Data yang diminta tidak ditemukan.';
  //       error.isOperational = true;
  //       break;
  //     case 'P2003':
  //       error.statusCode = 400;
  //       error.message = 'Data ini tidak bisa dihapus karena masih terhubung dengan data lain.';
  //       error.isOperational = true;
  //       break;
  //     case 'P2023':
  //       error.statusCode = 400;
  //       error.message = 'Format data tidak valid (misal: ID bukan UUID yang benar).';
  //       error.isOperational = true;
  //       break;
  //     case 'P1001':
  //     case 'P2024':
  //       error.statusCode = 503;
  //       error.message = 'Koneksi ke database gagal atau timeout.';
  //       break;
  //   }
  // }

  if (!env.isProduction) {
    sendErrorDev(error, req, res);
  } else {
    sendErrorProd(error, req, res);
  }
};