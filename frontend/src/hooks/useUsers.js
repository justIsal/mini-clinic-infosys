import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createUser, deleteUser, getUserById, getUsers, updateUser } from '../services/userService';

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],

    queryFn: async () => {
      const response = await getUsers();

      return response.data.data;
    },

    staleTime: 1000 * 60 * 5,
  });
};

export const useUserById = (id) => {
  return useQuery({
    queryKey: ['users', id],

    queryFn: async () => {
      const response = await getUserById(id);

      return response.data.data;
    },

    enabled: !!id,
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['users'],
      });
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateUser(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['users'],
      });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['users'],
      });
    },
  });
};
