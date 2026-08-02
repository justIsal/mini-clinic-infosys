import { z } from 'zod';

export const prescriptionSchema = z.object({
  medicineName: z.string().min(1, 'Nama obat harus diisi'),
  dosage: z.string().min(1, 'Dosis harus diisi'),
  notes: z.string().optional(),
});

export const medicalRecordSchema = z.object({
  subjectiveComplaint: z.string().min(3, 'Keluhan subjektif wajib diisi'),
  objectiveBloodPressure: z.string().optional(),
  objectiveTemperature: z.preprocess((val) => Number(val), z.number().optional()),
  objectiveWeight: z.preprocess((val) => Number(val), z.number().optional()),
  objectiveHeight: z.preprocess((val) => Number(val), z.number().optional()),
  assessmentDiagnosis: z.string().min(3, 'Assessment/Diagnosa wajib diisi'),
  planTherapy: z.string().min(3, 'Plan terapi wajib diisi'),
  prescriptions: z.array(prescriptionSchema).optional(),
});
