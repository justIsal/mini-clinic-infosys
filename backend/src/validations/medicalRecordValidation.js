import { z } from 'zod';

export const createMedicalRecordSchema = z.object({
  registrationId: z.string({
    required_error: 'ID Registrasi/Kunjungan wajib diisi',
  }).min(1, 'ID Registrasi tidak boleh kosong'),

  patientId: z.string({
    required_error: 'ID Pasien wajib diisi',
  }).min(1, 'ID Pasien tidak boleh kosong'),

  subjectiveComplaint: z.string({
    required_error: 'Keluhan subyektif pasien wajib diisi',
  }).min(3, 'Keluhan subyektif terlalu pendek'),

  objectiveBloodPressure: z.string().optional(),
  objectiveTemperature: z.number().optional(),
  objectiveWeight: z.number().optional(),
  objectiveHeight: z.number().optional(),

  assessmentDiagnosis: z.string({
    required_error: 'Diagnosa (Assessment) wajib diisi',
  }).min(3, 'Diagnosa terlalu pendek'),

  planTherapy: z.string({
    required_error: 'Rencana terapi (Plan) wajib diisi',
  }).min(3, 'Rencana terapi terlalu pendek'),
});