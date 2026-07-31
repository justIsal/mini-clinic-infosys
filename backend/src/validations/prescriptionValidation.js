import { z } from 'zod';

export const createPrescriptionSchema = z.object({
  medicalRecordId: z.string({
    required_error: 'ID Rekam Medis wajib diisi',
  }).min(1, 'ID Rekam Medis tidak boleh kosong'),

  medicineName: z.string({
    required_error: 'Nama obat wajib diisi',
  }).min(2, 'Nama obat terlalu pendek'),

  dosage: z.string({
    required_error: 'Dosis/Aturan pakai wajib diisi',
  }).min(1, 'Dosis tidak boleh kosong'),

  notes: z.string().optional(), 
});