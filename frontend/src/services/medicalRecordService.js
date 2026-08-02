import api from './api';

export const createMedicalRecord = async (data) => {
  return await api.post('/medical-records', data);
};

export const getMedicalRecordByPatientId = async (patientId) => {
  return await api.get(`/medical-records/patient/${patientId}`);
};

export const getMedicalRecordById = async (id) => {
  return await api.get(`/medical-records/${id}`);
};

export const getAllMedicalRecords = async () => {
  return await api.get('/medical-records');
};
