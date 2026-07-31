import bcrypt from 'bcrypt';
import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';

export const getAllUsers = catchAsync(async (req, res, next) => {
  const users = await prisma.user.findMany({
    select: { id: true, username: true, name: true, role: true, specialization: true },
  });

  if (!users.length) {
    return next(new AppError('User tidak ditemukan di sistem', 404));
  }

  res.status(200).json({ status: 'success', data: users });
});

export const getUserById = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, username: true, name: true, role: true, specialization: true },
  });

  if (!user) {
    return next(new AppError('User tidak ditemukan', 404));
  }

  res.status(200).json({ status: 'success', data: user });
});

export const createUser = catchAsync(async (req, res, next) => {
  const { username, password, name, role, specialization } = req.body;
  console.log('Received user data:', { username, password, name, role, specialization });

  if (!username || !password || !name) {
    return next(new AppError('Username, password, dan nama wajib diisi', 400));
  }
  const existingUser = await prisma.user.findUnique({ where: { username } });
  if (existingUser) {
    return next(new AppError('Username sudah digunakan', 400));
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await prisma.user.create({
    data: {
      username,
      password: hashedPassword,
      name,
      role: role || 'Dokter',
      specialization,
    },
    select: { id: true, username: true, name: true, role: true, specialization: true },
  });

  res.status(201).json({ status: 'success', data: newUser });
});

export const updateUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { username, password, name, role, specialization } = req.body;

  const userExist = await prisma.user.findUnique({ where: { id } });
  if (!userExist) {
    return next(new AppError('User tidak ditemukan', 404));
  }

  const updateData = { name, role, username, specialization };

  if (password) {
    updateData.password = await bcrypt.hash(password, 10);
  }

  const updatedUser = await prisma.user.update({
    where: { id },
    data: updateData,
    select: { id: true, username: true, name: true, role: true, specialization: true },
  });

  res.status(200).json({ status: 'success', data: updatedUser });
});

export const deleteUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const userExist = await prisma.user.findUnique({ where: { id } });
  if (!userExist) {
    return next(new AppError('User tidak ditemukan', 404));
  }

  await prisma.user.delete({ where: { id } });

  res.status(200).json({ status: 'success', message: 'User berhasil dihapus' });
});
