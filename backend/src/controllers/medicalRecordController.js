import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getAllMedicalRecords = catchAsync(async (req, res, next) => {
  const medicalRecords = await prisma.medicalRecord.findMany({
    include: {
      patient: true,
      registration: {
        include: {
          doctor: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  successResponse(res, 200, 'Berhasil mengambil semua rekam medis', medicalRecords);
});

export const getMedicalRecordById = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  
  const medicalRecord = await prisma.medicalRecord.findUnique({
    where: { id },
    include: {
      patient: true,
      registration: {
        include: {
          doctor: true,
        },
      },
      prescriptions: true,
      actions: true,
    },
  });

  if (!medicalRecord) {
    return errorResponse(res, 404, 'Rekam medis tidak ditemukan', null);
  }

  successResponse(res, 200, 'Berhasil mengambil detail rekam medis', medicalRecord);
});

export const createMedicalRecord = catchAsync(async (req, res, next) => {
  const {
    registrationId,
    patientId,
    subjectiveComplaint,
    objectiveBloodPressure,
    objectiveTemperature,
    objectiveWeight,
    objectiveHeight,
    assessmentDiagnosis,
    planTherapy,
  } = req.body;

  const registrationExist = await prisma.registration.findUnique({
    where: { id: registrationId },
  });

  if (!registrationExist) {
    return errorResponse(res, 404, 'Data registrasi kunjungan tidak ditemukan', null);
  }

  const existingRecord = await prisma.medicalRecord.findUnique({
    where: { registrationId },
  });

  if (existingRecord) {
    return errorResponse(res, 400, 'Rekam medis untuk kunjungan ini sudah pernah dibuat', null);
  }

  const [newMedicalRecord] = await prisma.$transaction([
    prisma.medicalRecord.create({
      data: {
        registrationId,
        patientId,
        subjectiveComplaint,
        objectiveBloodPressure,
        objectiveTemperature,
        objectiveWeight,
        objectiveHeight,
        assessmentDiagnosis,
        planTherapy,
      },
    }),
    prisma.registration.update({
      where: { id: registrationId },
      data: { status: 'Selesai' },
    }),
  ]);
  successResponse(res, 201, 'Rekam medis berhasil dibuat', newMedicalRecord);
});

export const getMedicalRecordsByPatient = catchAsync(async (req, res, next) => {
  const { patientId } = req.params;

  const patientExist = await prisma.patient.findUnique({ where: { id: patientId } });
  if (!patientExist) {
    return errorResponse(res, 404, 'Pasien tidak ditemukan', null);
  }

  const medicalRecords = await prisma.medicalRecord.findMany({
    where: { patientId },
    include: {
      registration: {
        select: {
          visitDate: true,
          poli: true,
          doctor: { select: { name: true } },
        },
      },
      prescriptions: true,
      actions: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  successResponse(res, 200, 'Berhasil mengambil data rekam medis', medicalRecords);
});
