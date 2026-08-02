import bcrypt from 'bcrypt';
import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getAllUsers = catchAsync(async (req, res, next) => {
  const users = await prisma.user.findMany({
    select: { id: true, username: true, name: true, role: true, specialization: true },
  });

  if (!users.length) {
    errorResponse(res, 404, 'User tidak ditemukan di sistem', null);
  }
  successResponse(res, 200, 'Berhasil mengambil data user', users);
});

export const getUserById = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, username: true, name: true, role: true, specialization: true },
  });

  if (!user) {
    return errorResponse(res, 404, 'User tidak ditemukan', null);
  }
  successResponse(res, 200, 'Berhasil mengambil data user', user);
});

export const createUser = catchAsync(async (req, res, next) => {
  const { username, password, name, role, specialization } = req.body;
  console.log('Received user data:', { username, password, name, role, specialization });

  if (!username || !password || !name) {
    return successResponse(res, 400, 'Username, password, dan nama wajib diisi', null);
  }
  const existingUser = await prisma.user.findUnique({ where: { username } });
  if (existingUser) {
    return successResponse(res, 400, 'Username sudah digunakan', null);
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
  successResponse(res, 201, 'User berhasil dibuat', newUser);
});

export const updateUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { username, password, name, role, specialization } = req.body;

  const userExist = await prisma.user.findUnique({ where: { id } });
  if (!userExist) {
    return errorResponse(res, 404, 'User tidak ditemukan', null);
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

  successResponse(res, 200, 'Data user berhasil diperbarui', updatedUser);
});

export const deleteUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const userExist = await prisma.user.findUnique({ where: { id } });
  if (!userExist) {
    return errorResponse(res, 404, 'User tidak ditemukan', null);
  }

  try {
    await prisma.user.delete({ where: { id } });
    successResponse(res, 200, 'User berhasil dihapus', null);
  } catch (error) {
    if (error.code === 'P2003') {
      return errorResponse(
        res,
        400,
        'Gagal menghapus! Pengguna ini tidak bisa dihapus karena sudah memiliki relasi dengan data lain (misal: Pendaftaran atau Rekam Medis).',
        null
      );
    }
    throw error;
  }
});
