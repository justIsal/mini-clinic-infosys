import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username wajib diisi'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

// Anda bisa menambahkan schema auth lainnya di sini, contoh:
// export const registerSchema = z.object({ ... })
