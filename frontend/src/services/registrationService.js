import api from './api';

export const getRegistrations = async () => {
  return await api.get('/registrations');
};

export const createRegistration = async (data) => {
  return await api.post('/registrations', data);
};

export const updateRegistration = async (id, data) => {
  return await api.put(`/registrations/${id}`, data);
};
