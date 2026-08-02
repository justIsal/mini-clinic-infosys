import api from './api';

export const createMedicalRecord = async (data) => {
  return await api.post('/medical-records', data);
};

export const getMedicalRecordByPatientId = async (patientId) => {
  return await api.get(`/medical-records/${patientId}`);
};
