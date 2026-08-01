export const ROLES = {
  ADMINISTRATOR: 'Administrator',
  DOKTER: 'Dokter',
  PETUGAS: 'Petugas',
};

export const GENDER = {
  LAKI_LAKI: 'Laki_laki',
  PEREMPUAN: 'Perempuan',
};

export const REGISTRATION_STATUS = {
  MENUNGGU: 'Menunggu',
  CHECK_IN: 'Check_In',
  PEMERIKSAAN: 'Pemeriksaan',
  SELESAI: 'Selesai',
};

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';
