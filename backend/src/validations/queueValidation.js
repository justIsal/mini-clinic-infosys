import { z } from 'zod';

const QueueStatusEnum = z.enum(
  ['Menunggu', 'Check_In', 'Pemeriksaan', 'Selesai', 'Dilewati', 'Batal'], 
  {
    errorMap: () => ({ 
      message: "Status tidak valid. Pilih: Menunggu, Check_In, Pemeriksaan, Selesai, Dilewati, atau Batal" 
    }),
  }
);

export const updateQueueStatusSchema = z.object({
  status: QueueStatusEnum,
});