import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { env } from '../config/env.js';
import { generateTokens } from '../utils/jwt.js'; 
import { loginSchema } from '../validations/authValidation.js'; 

export const login = catchAsync(async (req, res, next) => {
  const parsedData = loginSchema.parse(req.body);

  const user = await prisma.user.findUnique({ 
    where: { username: parsedData.username } 
  });

  if (!user || !(await bcrypt.compare(parsedData.password, user.password))) {
    return next(new AppError('Username atau password salah', 401));
  }

  const { accessToken, refreshToken } = generateTokens(user.id);

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: env.isProduction, 
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    status: 'success',
    data: {
      accessToken,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
      },
    },
  });
});

export const refresh = catchAsync(async (req, res, next) => {
  const { refreshToken } = req.cookies;

  if (!refreshToken) {
    return next(new AppError('Sesi telah habis, silakan login kembali', 401));
  }

  jwt.verify(refreshToken, env.jwtRefreshSecret, async (err, decoded) => {
    if (err) {
      return next(new AppError('Refresh token tidak valid atau kadaluarsa', 403));
    }

    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      return next(new AppError('User dari token ini sudah tidak ada', 401));
    }

    const accessToken = jwt.sign({ id: user.id }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    res.status(200).json({
      status: 'success',
      data: { accessToken },
    });
  });
});

export const logout = catchAsync(async (req, res, next) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict',
  });

  res.status(200).json({ status: 'success', message: 'Berhasil logout' });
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

  res.status(200).json({
    status: 'success',
    data: { user },
  });
});