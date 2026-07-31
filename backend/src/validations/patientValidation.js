import { z } from 'zod';

const GenderEnum = z.enum(['Laki_laki', 'Perempuan'], {
  errorMap: () => ({ message: "Gender harus diisi dengan 'Laki_laki' atau 'Perempuan'" }),
});

export const createPatientSchema = z.object({
  nik: z.string({
    required_error: 'NIK wajib diisi',
  })
    .length(16, 'NIK harus tepat 16 digit angka')
    .regex(/^\d+$/, 'NIK hanya boleh berisi angka'),
  
  name: z.string({
    required_error: 'Nama pasien wajib diisi',
  }).min(3, 'Nama minimal 3 karakter'),
  
  gender: GenderEnum,
  
  birthDate: z.string({
    required_error: 'Tanggal lahir wajib diisi',
  }).refine((date) => !isNaN(Date.parse(date)), {
    message: 'Format tanggal lahir tidak valid (gunakan format YYYY-MM-DD)',
  }),
  
  phone: z.string({
    required_error: 'Nomor telepon wajib diisi',
  })
    .min(10, 'Nomor telepon minimal 10 digit')
    .regex(/^[0-9+]+$/, 'Nomor telepon hanya boleh berisi angka dan simbol +'),
  
  address: z.string({
    required_error: 'Alamat wajib diisi',
  }).min(5, 'Alamat terlalu pendek'),
});
export const updatePatientSchema = z.object({
  medicalRecordNumber: z.string().min(1, 'Nomor Rekam Medis tidak boleh kosong').optional(),
  
  nik: z.string()
    .length(16, 'NIK harus tepat 16 digit angka')
    .regex(/^\d+$/, 'NIK hanya boleh berisi angka')
    .optional(),
  
  name: z.string().min(3, 'Nama minimal 3 karakter').optional(),
  
  gender: GenderEnum.optional(),
  
  birthDate: z.string()
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Format tanggal lahir tidak valid',
    })
    .optional(),
  
  phone: z.string()
    .min(10, 'Nomor telepon minimal 10 digit')
    .regex(/^[0-9+]+$/, 'Nomor telepon hanya boleh berisi angka dan simbol +')
    .optional(),
  
  address: z.string().min(5, 'Alamat terlalu pendek').optional(),
});