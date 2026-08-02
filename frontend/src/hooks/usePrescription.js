import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createPrescription, getPrescriptionById } from '../services/prescriptionService';

export const useCreatePrescription = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPrescription,
    onSuccess: () => {
      queryClient.invalidateQueries(['patient-medical-records']);
    },
  });
};

export const usePrescriptionById = (id) => {
  return useQuery({
    queryKey: ['prescription', id],
    queryFn: () => getPrescriptionById(id),
    enabled: !!id,
  });
};
