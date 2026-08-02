import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { env } from '../config/env.js';
import { errorResponse } from '../utils/response.js';

export const protect = catchAsync(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  console.log('Token from header:', token);

  if (!token) {
    return errorResponse(
      res,
      401,
      'Anda belum login. Silakan login untuk mendapatkan akses.',
      null,
    );
  }

  const decoded = await promisify(jwt.verify)(token, env.jwtSecret);

  const currentUser = await prisma.user.findUnique({
    where: { id: decoded.id },
  });

  if (!currentUser) {
    return errorResponse(res, 401, 'User yang memiliki token ini sudah tidak ada.', null);
  }

  req.user = currentUser;
  next();
});

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return errorResponse(
        res,
        403,
        'Anda tidak memiliki izin (role) untuk melakukan aksi ini.',
        null,
      );
    }
    next();
  };
};
