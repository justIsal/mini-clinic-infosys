export const dummyRegistrations = [
  {
    id: 'reg1',
    queueNumber: 'A-001',
    patientId: 'p1',
    doctorId: 'u2',
    poli: 'Poli Umum',
    visitDate: '2024-05-20',
    paymentMethod: 'BPJS',
    initialComplaint: 'Pusing dan mual',
    status: 'MENUNGGU' // MENUNGGU, DIPERIKSA, SELESAI, BATAL
  },
  {
    id: 'reg2',
    queueNumber: 'A-002',
    patientId: 'p3',
    doctorId: 'u2',
    poli: 'Poli Umum',
    visitDate: '2024-05-20',
    paymentMethod: 'Umum',
    initialComplaint: 'Batuk pilek sudah seminggu',
    status: 'DIPERIKSA'
  },
  {
    id: 'reg3',
    queueNumber: 'B-001',
    patientId: 'p2',
    doctorId: 'u3',
    poli: 'Poli Gigi',
    visitDate: '2024-05-20',
    paymentMethod: 'Asuransi Swasta',
    initialComplaint: 'Tambalan gigi lepas',
    status: 'SELESAI'
  }
];
