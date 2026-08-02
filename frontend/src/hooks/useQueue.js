import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTodayQueues, callQueue, updateQueueStatus } from '../services/queueService';

export const useTodayQueues = () => {
  return useQuery({
    queryKey: ['today-queues'],
    queryFn: async () => {
      const res = await getTodayQueues();
      return res.data.data;
    },
    refetchInterval: 10000,
  });
};

export const useCallQueue = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: callQueue,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['today-queues'] });
    },
  });
};

export const useUpdateQueueStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => updateQueueStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['today-queues'] });
    },
  });
};
