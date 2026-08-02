export const mockDoctors = [
  { id: 'D001', name: 'Dr. Andi Pratama', poli: 'Poli Umum', jadwal: '08:00 - 14:00', image: 'A' },
  { id: 'D002', name: 'Drg. Budi Santoso', poli: 'Poli Gigi', jadwal: '09:00 - 15:00', image: 'B' },
  { id: 'D003', name: 'Dr. Citra Lestari', poli: 'Poli KIA', jadwal: '10:00 - 16:00', image: 'C' },
  { id: 'D004', name: 'Dr. Doni Kurniawan', poli: 'Poli Umum', jadwal: '14:00 - 20:00', image: 'D' },
  { id: 'D005', name: 'Drg. Eka Wati', poli: 'Poli Gigi', jadwal: '15:00 - 20:00', image: 'E' },
];

// Generate 50 dummy patients
export const mockPatients = Array.from({ length: 50 }, (_, i) => ({
  id: `P${String(i + 1).padStart(3, '0')}`,
  noRm: `RM-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}-${String(Math.floor(Math.random() * 100)).padStart(2, '0')}`,
  name: [
    'Budi Hartono', 'Siti Aminah', 'Agus Setiawan', 'Dewi Lestari', 'Joko Widodo', 
    'Mega Wati', 'Rudi Heryanto', 'Ani Yudhoyono', 'Susilo Bambang', 'Iwan Fals',
    'Tukul Arwana', 'Dian Sastro', 'Nicholas Saputra', 'Raisa Andriana', 'Isyana Sarasvati'
  ][i % 15] + (i > 14 ? ` ${i}` : ''),
  nik: `320${Math.floor(Math.random() * 1000000000000)}`,
  gender: i % 2 === 0 ? 'Laki-laki' : 'Perempuan',
  address: `Jl. Merdeka No. ${i + 1}, Jakarta`,
  phone: `0812${Math.floor(Math.random() * 100000000)}`,
  type: i % 3 === 0 ? 'BPJS' : 'Umum',
  bpjsNumber: i % 3 === 0 ? `000${Math.floor(Math.random() * 1000000000)}` : null,
  createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0],
}));

// Helper to get random status
const getStatus = (index) => {
  if (index < 5) return 'MENUNGGU';
  if (index < 7) return 'TERLEWATI';
  if (index < 12) return 'CHECK IN';
  if (index < 17) return 'DIPERIKSA';
  return 'SELESAI';
};

// Generate 40 queues for today
export const mockQueues = Array.from({ length: 40 }, (_, i) => {
  const patient = mockPatients[i];
  const doctor = mockDoctors[i % mockDoctors.length];
  const status = getStatus(i);
  
  return {
    id: `Q${String(i + 1).padStart(3, '0')}`,
    queueNumber: `${doctor.poli === 'Poli Umum' ? 'A' : doctor.poli === 'Poli Gigi' ? 'B' : 'C'}-${String(i + 1).padStart(3, '0')}`,
    patientId: patient.id,
    patient,
    doctorId: doctor.id,
    doctor,
    poli: doctor.poli,
    type: patient.type,
    status: status,
    date: new Date().toISOString().split('T')[0],
    time: `0${8 + Math.floor(i / 4)}:${String((i % 4) * 15).padStart(2, '0')}`,
    paymentTotal: status === 'SELESAI' ? (patient.type === 'BPJS' ? 0 : 150000) : null,
  };
});
