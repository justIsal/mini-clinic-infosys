import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

const fetchAdminDashboard = async () => {
  const { data } = await api.get('/dashboard/admin');
  return data.data; 
};

export const useAdminDashboard = () => {
  return useQuery({
    queryKey: ['adminDashboard'],
    queryFn: fetchAdminDashboard,
    refetchInterval: 30000,
  });
};
