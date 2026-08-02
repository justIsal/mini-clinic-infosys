export const ROLES = {
  ADMINISTRATOR: 'Administrator',
  DOKTER: 'Dokter',
  PETUGAS: 'Petugas',
};

export const GENDER = {
  LAKI_LAKI: 'Laki_laki',
  PEREMPUAN: 'Perempuan',
};
export const QUEUE_STATUS = {
  MENUNGGU: 'Menunggu',
  CHECKIN: 'Check In',
  DIPERIKSA: 'Diperiksa',
  SELESAI: 'Selesai',
  TERLEWATI: 'Terlewati',
};

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';
