import api from './api';

export const getQueues = async () => {
  return await api.get('/queues');
};

export const getTodayQueues = async () => {
  return await api.get('/queues');
};

export const createQueue = async (data) => {
  return await api.post('/queues', data);
};

export const callQueue = async (id) => {
  return await api.put(`/queues/${id}/call`);
};

export const updateQueueStatus = async (id, status) => {
  return await api.put(`/queues/${id}/status`, { status });
};
