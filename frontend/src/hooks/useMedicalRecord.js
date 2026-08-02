import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createMedicalRecord, getMedicalRecordByPatientId, getMedicalRecordById, getAllMedicalRecords } from '../services/medicalRecordService';

export const useCreateMedicalRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createMedicalRecord,
    onSuccess: (response, variables) => {
      queryClient.invalidateQueries(['patient-medical-records', variables.patientId]);
      queryClient.invalidateQueries(['today-queues']);
    },
  });
};

export const useMedicalRecordsByPatient = (patientId) => {
  return useQuery({
    queryKey: ['patient-medical-records', patientId],
    queryFn: async () => {
      const res = await getMedicalRecordByPatientId(patientId);
      return res.data.data;
    },
    enabled: !!patientId,
  });
};

export const useMedicalRecordById = (id) => {
  return useQuery({
    queryKey: ['medical-record', id],
    queryFn: async () => {
      const res = await getMedicalRecordById(id);
      return res.data.data;
    },
    enabled: !!id,
  });
};

export const useAllMedicalRecords = () => {
  return useQuery({
    queryKey: ['medical-records'],
    queryFn: async () => {
      const res = await getAllMedicalRecords();
      return res.data.data;
    },
  });
};
