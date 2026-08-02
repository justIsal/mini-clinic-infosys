import api from './api';

export const login = async (payload) => {
  const { data } = await api.post('/auth/login', payload);

  return data;
};

export const logout = async () => {
  try {
    await api.post('/logout');
  } catch (err) {
    console.error('Logout error', err);
  }
};
