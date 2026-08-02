import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  getPatients,
  getPatientsByDoctorId,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
} from '../services/patientService';

export const usePatients = () => {
  return useQuery({
    queryKey: ['patients'],
    queryFn: async () => {
      const res = await getPatients();
      return res.data.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const usePatientsByDoctor = (doctorId) => {
  return useQuery({
    queryKey: ['patients', 'doctor', doctorId],
    queryFn: async () => {
      const res = await getPatientsByDoctorId(doctorId);
      return res.data.data;
    },
    enabled: !!doctorId,
  });
};

export const usePatient = (id) => {
  return useQuery({
    queryKey: ['patients', id],
    queryFn: async () => {
      const res = await getPatientById(id);
      return res.data.data;
    },
    enabled: !!id,
  });
};

export const useCreatePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPatient,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['patients'],
      });
    },
  });
};

export const useUpdatePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updatePatient(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['patients'],
      });

      queryClient.invalidateQueries({
        queryKey: ['patients', variables.id],
      });
    },
  });
};

export const useDeletePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePatient,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['patients'],
      });
    },
  });
};