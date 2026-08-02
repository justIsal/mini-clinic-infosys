import { z } from 'zod';

export const registrationSchema = z.object({
  patientId: z.string().min(1, 'Pilih pasien terlebih dahulu'),
  doctorId: z.string().min(1, 'Pilih dokter spesialis'),
  poli: z.string().min(1, 'Pilih poli tujuan'),
  visitDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Tanggal kunjungan tidak valid',
  }),
  paymentMethod: z.string().min(1, 'Pilih metode pembayaran'),
  initialComplaint: z.string().min(5, 'Tuliskan keluhan awal pasien dengan jelas'),
});
