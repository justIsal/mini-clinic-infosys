import api from './api';

export const createPrescription = async (data) => {
  return await api.post('/prescriptions', data);
};

export const getPrescriptionById = async (id) => {
  return await api.get(`/prescriptions/${id}`);
};
