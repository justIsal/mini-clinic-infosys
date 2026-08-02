import api from './api';

export const getPatients = async () => {
  return await api.get('/patients');
};

export const getPatientsByDoctorId = async (doctorId) => {
  return await api.get(`/patients/doctor/${doctorId}`);
};

export const getPatientById = async (id) => {
  return await api.get(`/patients/${id}`);
};

export const createPatient = async (data) => {
  return await api.post('/patients', data);
};

export const updatePatient = async (id, data) => {
  return await api.put(`/patients/${id}`, data);
};

export const deletePatient = async (id) => {
  return await api.delete(`/patients/${id}`);
};
