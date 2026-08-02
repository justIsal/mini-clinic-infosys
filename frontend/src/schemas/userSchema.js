import { z } from 'zod';
import { ROLES } from '../utils/constants';

export const userSchema = z.object({
  username: z.string().min(4, 'Username minimal 4 karakter').max(50, 'Username maksimal 50 karakter'),
  password: z.string().min(6, 'Password minimal 6 karakter').optional().or(z.literal('')),
  role: z.enum([ROLES.ADMINISTRATOR, ROLES.DOKTER, ROLES.PETUGAS], {
    errorMap: () => ({ message: 'Pilih role yang valid' })
  }),
  name: z.string().min(3, 'Nama lengkap minimal 3 karakter'),
  specialization: z.string().optional().nullable(),
});
