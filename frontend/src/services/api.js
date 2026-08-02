import axios from 'axios';
import { API_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});
import { toast } from '../components/fragment/ToastContainer';

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (config.method && config.method.toUpperCase() !== 'GET') {
    const toastId = Math.random().toString(36).substring(2, 9);
    config.meta = config.meta || {};
    config.meta.toastId = toastId;
    
    toast.loading('Memproses data...', { id: toastId });
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    if (response.config?.meta?.toastId) {
      toast.success(response.data?.message || 'Berhasil', { 
        id: response.config.meta.toastId 
      });
    }
    return response;
  },
  (error) => {
    const toastId = error.config?.meta?.toastId;
    let errorMsg = error.response?.data?.message || 'Terjadi kesalahan sistem';
    
    const validationErrors = error.response?.data?.errors?.validation || error.response?.data?.errors?.error?.validationErrors;
    if (validationErrors && typeof validationErrors === 'object') {
      const fieldErrors = Object.values(validationErrors);
      if (fieldErrors.length > 0) {
        errorMsg = fieldErrors.join(', ');
      }
    }
    
    if (error.config?.method?.toUpperCase() !== 'GET') {
      toast.error(errorMsg, { id: toastId });
    }
    
    return Promise.reject(error);
  }
);

export default api;
