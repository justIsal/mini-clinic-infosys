import { z } from 'zod';

const RoleEnum = z.enum(['Administrator', 'Dokter', 'Petugas'], {
  errorMap: () => ({ message: "Role harus berupa Administrator, Dokter, atau Petugas" })
});

export const createUserSchema = z.object({
  username: z.string().min(3, { message: "Username minimal 3 karakter" }),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }),
  name: z.string().min(1, { message: "Nama wajib diisi" }),
  role: RoleEnum.default('Dokter'),
  specialization: z.string().optional(),
});

export const updateUserSchema = z.object({
  username: z.string().min(3, { message: "Username minimal 3 karakter" }).optional(),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }).optional(),
  name: z.string().min(1, { message: "Nama wajib diisi" }).optional(),
  role: RoleEnum.optional(),
  specialization: z.string().optional(),
});