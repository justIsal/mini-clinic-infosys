import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const createPrescription = catchAsync(async (req, res, next) => {
  const { medicalRecordId, medicineName, dosage, notes } = req.body;

  const recordExist = await prisma.medicalRecord.findUnique({
    where: { id: medicalRecordId },
  });

  if (!recordExist) {
    return errorResponse(res, 404, 'Rekam Medis tidak ditemukan', null);
  }

  const newPrescription = await prisma.prescription.create({
    data: {
      medicalRecordId,
      medicineName,
      dosage,
      notes,
    },
  });
  successResponse(res, 201, 'Resep obat berhasil dibuat', newPrescription);
});

export const getPrescriptionById = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const prescription = await prisma.prescription.findUnique({
    where: { id },
    include: {
      medicalRecord: {
        select: {
          assessmentDiagnosis: true,
          patient: {
            select: { name: true, medicalRecordNumber: true },
          },
          registration: {
            select: { doctor: { select: { name: true } } },
          },
        },
      },
    },
  });

  if (!prescription) {
    return errorResponse(res, 404, 'Resep obat tidak ditemukan', null);
  }
   

  successResponse(res, 200, 'Berhasil mengambil data resep obat', prescription);
});
