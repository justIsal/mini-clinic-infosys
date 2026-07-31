import { z } from 'zod';

export const createRegistrationSchema = z.object({
  patientId: z.string({
    required_error: 'ID Pasien wajib diisi',
  }).min(1, 'ID Pasien tidak boleh kosong'),

  doctorId: z.string({
    required_error: 'ID Dokter wajib diisi',
  }).min(1, 'ID Dokter tidak boleh kosong'),

  poli: z.string({
    required_error: 'Poli tujuan wajib diisi',
  }).min(1, 'Poli tidak boleh kosong'),

  visitDate: z.string({
    required_error: 'Tanggal kunjungan wajib diisi',
  }).refine((date) => !isNaN(Date.parse(date)), {
    message: 'Format tanggal kunjungan tidak valid (gunakan format YYYY-MM-DD atau ISO-8601)',
  }),

  paymentMethod: z.string({
    required_error: 'Metode pembayaran wajib diisi',
  }).min(1, 'Metode pembayaran tidak boleh kosong'),

  initialComplaint: z.string({
    required_error: 'Keluhan awal wajib diisi',
  }).min(3, 'Keluhan awal terlalu pendek'),
});

export const updateRegistrationSchema = z.object({
  poli: z.string().min(1, 'Poli tidak boleh kosong').optional(),
  
  paymentMethod: z.string().min(1, 'Metode pembayaran tidak boleh kosong').optional(),
  
  initialComplaint: z.string().min(3, 'Keluhan awal terlalu pendek').optional(),
});