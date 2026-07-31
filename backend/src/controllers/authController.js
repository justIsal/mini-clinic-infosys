import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { env } from '../config/env.js';
import { generateTokens } from '../utils/jwt.js';
import { loginSchema } from '../validations/authValidation.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const login = catchAsync(async (req, res, next) => {
  const parsedData = loginSchema.parse(req.body);

  const user = await prisma.user.findUnique({
    where: { username: parsedData.username },
  });

  if (!user || !(await bcrypt.compare(parsedData.password, user.password))) {
    return errorResponse(res, 401, 'Username atau password salah', null);
  }

  const { accessToken, refreshToken } = generateTokens(user.id);

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  successResponse(res, 200, 'Login berhasil', {
    accessToken,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
  });
});

export const refresh = catchAsync(async (req, res, next) => {
  const { refreshToken } = req.cookies;

  if (!refreshToken) {
    return errorResponse(res, 401, 'Sesi telah habis, silakan login kembali', null);
  }

  jwt.verify(refreshToken, env.jwtRefreshSecret, async (err, decoded) => {
    if (err) {
      return errorResponse(res, 403, 'Refresh token tidak valid atau kadaluarsa', null);
    }

    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      return errorResponse(res, 401, 'User dari token ini sudah tidak ada', null);
    }

    const accessToken = jwt.sign({ id: user.id }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });
    successResponse(res, 200, 'Token akses berhasil diperbarui', {
      accessToken,
    });
  });
});

export const logout = catchAsync(async (req, res, next) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict',
  });
  successResponse(res, 200, 'Logout berhasil', null);
});

export const getMe = catchAsync(async (req, res, next) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      username: true,
      name: true,
      role: true,
      specialization: true,
    },
  });
  successResponse(res, 200, 'Berhasil mengambil data user', user);
});
