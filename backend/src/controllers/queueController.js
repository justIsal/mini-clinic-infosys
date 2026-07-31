import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getTodayQueues = catchAsync(async (req, res, next) => {
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);

  const queues = await prisma.registration.findMany({
    where: {
      visitDate: { gte: todayStart, lte: todayEnd },
    },
    select: {
      id: true,
      queueNumber: true,
      status: true,
      poli: true,
      patient: { select: { name: true } },
    },
    orderBy: { queueNumber: 'asc' },
  });
  successResponse(res, 200, 'Berhasil mengambil data antrean hari ini', queues);
});

export const createQueue = catchAsync(async (req, res, next) => {
  errorResponse(
    res,
    400,
    'Silakan gunakan endpoint POST /registrations untuk membuat antrean.',
    null,
  );
});

export const callQueue = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const queue = await prisma.registration.findUnique({
    where: { id },
    include: { patient: { select: { name: true } } },
  });

  if (!queue) {
    return errorResponse(res, 404, 'Antrean tidak ditemukan', null);
  }

  successResponse(res, 200, `Memanggil antrean ${queue.queueNumber}`, queue);
});

export const updateQueueStatus = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  const queueExist = await prisma.registration.findUnique({ where: { id } });
  if (!queueExist) {
    return errorResponse(res, 404, 'Antrean tidak ditemukan', null);
  }

  const updatedQueue = await prisma.registration.update({
    where: { id },
    data: { status },
  });
  successResponse(res, 200, 'Berhasil memperbarui status antrean', updatedQueue);
});
