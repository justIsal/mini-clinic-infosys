import { GENDER } from '../utils/constants';

export const dummyPatients = [
  {
    id: 'p1',
    medicalRecordNumber: 'RM-202310-001',
    nik: '3201010101900001',
    name: 'Agus Subagyo',
    gender: GENDER.LAKI_LAKI,
    birthDate: '1990-05-12',
    phone: '081234567890',
    address: 'Jl. Merdeka No 10, Jakarta',
  },
  {
    id: 'p2',
    medicalRecordNumber: 'RM-202310-002',
    nik: '3201010101850002',
    name: 'Rina Marlina',
    gender: GENDER.PEREMPUAN,
    birthDate: '1985-08-20',
    phone: '081987654321',
    address: 'Jl. Mawar No 5, Bandung',
  },
  {
    id: 'p3',
    medicalRecordNumber: 'RM-202310-003',
    nik: '3201010101700003',
    name: 'Bambang Pamungkas',
    gender: GENDER.LAKI_LAKI,
    birthDate: '1970-11-01',
    phone: '081122334455',
    address: 'Jl. Jendral Sudirman No 45, Surabaya',
  },
  {
    id: 'p4',
    medicalRecordNumber: 'RM-202311-004',
    nik: '3201010102000004',
    name: 'Siti Nurhaliza',
    gender: GENDER.PEREMPUAN,
    birthDate: '2000-01-15',
    phone: '085566778899',
    address: 'Jl. Pahlawan No 99, Semarang',
  }
];
