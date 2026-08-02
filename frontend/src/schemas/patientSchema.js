import { z } from 'zod';
import { GENDER } from '../utils/constants';

export const patientSchema = z.object({
  medicalRecordNumber: z.string().optional(), // Biasanya di-generate otomatis oleh sistem
  nik: z.string().length(16, 'NIK harus 16 digit angka').regex(/^\d+$/, 'NIK hanya boleh berisi angka'),
  name: z.string().min(3, 'Nama pasien minimal 3 karakter'),
  gender: z.enum([GENDER.LAKI_LAKI, GENDER.PEREMPUAN], {
    errorMap: () => ({ message: 'Pilih jenis kelamin yang valid' })
  }),
  birthDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Tanggal lahir tidak valid',
  }),
  phone: z.string().min(10, 'Nomor telepon tidak valid').regex(/^\d+$/, 'Hanya masukkan angka'),
  address: z.string().min(5, 'Alamat terlalu pendek'),
});
