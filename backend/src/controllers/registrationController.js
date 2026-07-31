import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getAllRegistrations = catchAsync(async (req, res, next) => {
  const registrations = await prisma.registration.findMany({
    include: {
      patient: { select: { name: true, medicalRecordNumber: true } },
      doctor: { select: { name: true, specialization: true } },
    },
    orderBy: { visitDate: 'desc' },
  });
  successResponse(res, 200, 'Berhasil mengambil data pendaftaran', registrations);
});

export const getRegistrationById = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const registration = await prisma.registration.findUnique({
    where: { id },
    include: {
      patient: { select: { name: true, medicalRecordNumber: true } },
      doctor: { select: { name: true, specialization: true } },
    },
  });

  if (!registration) {
    return errorResponse(res, 404, 'Data pendaftaran tidak ditemukan', null);
  }

  successResponse(res, 200, 'Berhasil mengambil data pendaftaran', registration);
});

export const createRegistration = catchAsync(async (req, res, next) => {
  const { patientId, doctorId, poli, visitDate, paymentMethod, initialComplaint } = req.body;

  if (!patientId || !doctorId || !poli || !visitDate || !paymentMethod || !initialComplaint) {
    return errorResponse(res, 400, 'Semua field pendaftaran wajib diisi', null);
  }

  const dateObj = new Date(visitDate);
  const startOfDay = new Date(dateObj.setHours(0, 0, 0, 0));
  const endOfDay = new Date(dateObj.setHours(23, 59, 59, 999));

  const poliCode = poli.charAt(0).toUpperCase();

  const lastQueue = await prisma.registration.findFirst({
    where: {
      poli,
      visitDate: { gte: startOfDay, lte: endOfDay },
    },
    orderBy: { queueNumber: 'desc' }, 
  });

  let nextNumber = 1;
  if (lastQueue && lastQueue.queueNumber) {
    const lastSequence = lastQueue.queueNumber.split('-')[1];
    nextNumber = parseInt(lastSequence) + 1;
  }

  const generatedQueue = `${poliCode}-${nextNumber.toString().padStart(3, '0')}`;

  const newRegistration = await prisma.registration.create({
    data: {
      patientId,
      doctorId,
      poli,
      visitDate: new Date(visitDate),
      paymentMethod,
      initialComplaint,
      queueNumber: generatedQueue, 
      status: 'Menunggu', 
    },
    include: {
      patient: { select: { name: true } },
    }
  });

  successResponse(res, 201, 'Pendaftaran berhasil dibuat', newRegistration);
});

export const updateRegistration = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { poli, paymentMethod, initialComplaint } = req.body;

  const registrationExist = await prisma.registration.findUnique({ where: { id } });
  if (!registrationExist) {
    return errorResponse(res, 404, 'Data pendaftaran tidak ditemukan', null);
  }

  const updatedRegistration = await prisma.registration.update({
    where: { id },
    data: { poli, paymentMethod, initialComplaint },
  });

  successResponse(res, 200, 'Data pendaftaran berhasil diperbarui', updatedRegistration);
});