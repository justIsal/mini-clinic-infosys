export const dummyMedicalRecords = [
  {
    id: 'mr1',
    patientId: 'p1',
    doctorId: 'u2',
    date: '2023-10-15T09:00:00Z',
    subjectiveComplaint: 'Demam sejak 3 hari yang lalu, batuk berdahak',
    objectiveBloodPressure: '120/80',
    objectiveTemperature: 38.5,
    objectiveWeight: 70,
    objectiveHeight: 175,
    assessmentDiagnosis: 'ISPA',
    planTherapy: 'Istirahat yang cukup, perbanyak minum air putih',
    prescriptions: [
      { medicineName: 'Paracetamol', dosage: '3 x 500mg', notes: 'Sesudah makan' },
      { medicineName: 'Ambroxol', dosage: '3 x 1 tab', notes: 'Sesudah makan' }
    ]
  },
  {
    id: 'mr2',
    patientId: 'p2',
    doctorId: 'u3',
    date: '2023-10-16T10:30:00Z',
    subjectiveComplaint: 'Sakit gigi bagian bawah belakang, gusi bengkak',
    objectiveBloodPressure: '110/70',
    objectiveTemperature: 36.8,
    objectiveWeight: 55,
    objectiveHeight: 160,
    assessmentDiagnosis: 'Pulpitis akut',
    planTherapy: 'Rencana ekstraksi gigi jika bengkak sudah mereda',
    prescriptions: [
      { medicineName: 'Ibuprofen', dosage: '3 x 400mg', notes: 'Bila nyeri' },
      { medicineName: 'Amoxicillin', dosage: '3 x 500mg', notes: 'Habiskan' }
    ]
  }
];
