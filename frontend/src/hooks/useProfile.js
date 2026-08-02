import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getProfile } from '../services/profileService';
import { useUserById } from './useUsers';

export const useProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  });
};
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => useUserById(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['profile'],
      });
    },
  });
};
