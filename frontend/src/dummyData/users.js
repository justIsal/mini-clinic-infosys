import { ROLES } from '../utils/constants';

export const dummyUsers = [
  {
    id: 'u1',
    username: 'admin1',
    name: 'Budi Administrator',
    role: ROLES.ADMINISTRATOR,
  },
  {
    id: 'u2',
    username: 'dokter_andi',
    name: 'dr. Andi Pratama',
    role: ROLES.DOKTER,
    specialization: 'Poli Umum',
  },
  {
    id: 'u3',
    username: 'dokter_siti',
    name: 'dr. Siti Aminah',
    role: ROLES.DOKTER,
    specialization: 'Poli Gigi',
  },
  {
    id: 'u4',
    username: 'petugas1',
    name: 'Dewi Petugas',
    role: ROLES.PETUGAS,
  },
];
