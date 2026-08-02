import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { errorResponse, successResponse } from '../utils/response.js';
import { getDayRangeJakarta } from '../utils/date.js';

export const getTodayQueues = catchAsync(async (req, res, next) => {
  const { startOfDay: todayStart, endOfDay: todayEnd } = getDayRangeJakarta();
  console.log('Cari dari (WIB):', todayStart.toISOString());
  console.log('Sampai (WIB):', todayEnd.toISOString());

  const queues = await prisma.registration.findMany({
    where: {
      visitDate: { gte: todayStart, lte: todayEnd },
    },
    select: {
      id: true,
      queueNumber: true,
      status: true,
      poli: true,
      doctorId: true,
      patientId: true,
      initialComplaint: true,
      visitDate: true,
      createdAt: true,
      paymentMethod: true,
      patient: { select: { name: true, medicalRecordNumber: true } },
      doctor: { select: { name: true } },
    },
    orderBy: { createdAt: 'asc' },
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
