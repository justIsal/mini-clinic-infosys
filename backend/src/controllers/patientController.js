import prisma from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getAllPatients = catchAsync(async (req, res, next) => {
  const patients = await prisma.patient.findMany({
    orderBy: { createdAt: 'desc' },
  });

  if (!patients.length) {
    return next(new AppError('Data pasien masih kosong', 404));
  }
  return successResponse(res, 200, 'Success fetch patients data', patients);
});

export const getPatientsByDoctorId = catchAsync(async (req, res, next) => {
  const { doctorId } = req.params;

  const patients = await prisma.patient.findMany({
    where: {
      registrations: {
        some: {
          doctorId: doctorId,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return successResponse(res, 200, 'Success fetch patients by doctor', patients);
});

export const getPatientById = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const patient = await prisma.patient.findUnique({
    where: { id },
  });

  if (!patient) {
    return errorResponse(res, 404, 'Pasien tidak ditemukan', null);
  }
  
  return successResponse(res, 200, 'Success fetch patient data', patient);
});

export const createPatient = catchAsync(async (req, res, next) => {
  const { nik, name, gender, birthDate, phone, address } = req.body;

  const existingPatient = await prisma.patient.findFirst({ where: { nik } });
  if (existingPatient) {
    return errorResponse(res, 400, 'NIK sudah terdaftar di sistem', null);
  }

  const currentYear = new Date().getFullYear();

  const lastPatient = await prisma.patient.findFirst({
    where: {
      medicalRecordNumber: {
        startsWith: `RM-${currentYear}-`,
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  let nextNumber = 1;
  if (lastPatient) {
    const lastSequence = lastPatient.medicalRecordNumber.split('-')[2];
    nextNumber = parseInt(lastSequence) + 1;
  }

  const generatedRM = `RM-${currentYear}-${nextNumber.toString().padStart(4, '0')}`;

  const newPatient = await prisma.patient.create({
    data: {
      medicalRecordNumber: generatedRM,
      nik,
      name,
      gender,
      birthDate: new Date(birthDate),
      phone,
      address,
    },
  });

  return successResponse(res, 201, 'Success create patient', newPatient);
});

export const updatePatient = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { medicalRecordNumber, nik, name, gender, birthDate, phone, address } = req.body;

  const patientExist = await prisma.patient.findUnique({ where: { id } });
  if (!patientExist) {
    return next(new AppError('Pasien tidak ditemukan', 404));
  }

  if (nik || medicalRecordNumber) {
    const duplicateCheck = await prisma.patient.findFirst({
      where: {
        OR: [{ nik: nik || undefined }, { medicalRecordNumber: medicalRecordNumber || undefined }],
        NOT: { id },
      },
    });

    if (duplicateCheck) {
      return errorResponse(res, 400, 'NIK atau Nomor Rekam Medis sudah dipakai oleh pasien lain', null);
    }
      
  }

  const updatedPatient = await prisma.patient.update({
    where: { id },
    data: {
      medicalRecordNumber,
      nik,
      name,
      gender,
      birthDate: birthDate ? new Date(birthDate) : undefined,
      phone,
      address,
    },
  });

  return successResponse(res, 200, 'Success update patient', updatedPatient);
});

export const deletePatient = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const patientExist = await prisma.patient.findUnique({ where: { id } });
  if (!patientExist) {
    return errorResponse(res, 404, 'Pasien tidak ditemukan', null);
  }

  await prisma.$transaction([
    prisma.registration.deleteMany({ where: { patientId: id } }),
    prisma.medicalRecord.deleteMany({ where: { patientId: id } }),
    prisma.patient.delete({ where: { id } })
  ]);
  return successResponse(res, 200, 'Success delete patient', null);
});
