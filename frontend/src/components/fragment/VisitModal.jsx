import React from 'react';
import { useForm } from 'react-hook-form';
import { FileSignature } from 'lucide-react';
import { useCreateRegistration } from '../../hooks/useRegistration';
import Modal from '../element/Modal';
import Button from '../element/Button';

const VisitModal = ({ isOpen, onClose, selectedPatient, doctors }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      visitDate: new Date().toISOString().split('T')[0], 
    },
  });

  const createRegistration = useCreateRegistration();

  const onSubmit = (data) => {
    const payload = {
      ...data,
      patientId: selectedPatient?.id,
    };
    createRegistration.mutate(payload, {
      onSuccess: () => {
        reset();
        onClose();
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Buat Kunjungan" size="md">
      {selectedPatient && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center mb-4">
            <div className="h-12 w-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold mr-4 text-xl">
              {selectedPatient.name.charAt(0)}
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">{selectedPatient.name}</h4>
              <p className="text-xs text-slate-500">
                RM: {selectedPatient.noRm} • NIK: {selectedPatient.nik}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Pilih Poli Tujuan</label>
            <select
              {...register('poli', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              <option value="Umum">Poli Umum</option>
              <option value="Gigi">Poli Gigi</option>
              <option value="KIA">Poli KIA</option>
            </select>
            {errors.poli && <span className="text-xs text-red-500">Poli wajib dipilih</span>}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Pilih Dokter</label>
            <select
              {...register('doctorId', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              <option value="">Pilih Dokter</option>
              {doctors?.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} ({doc.specialization || 'Umum'})
                </option>
              ))}
            </select>
            {errors.doctorId && <span className="text-xs text-red-500">Dokter wajib dipilih</span>}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Keluhan Awal</label>
            <textarea
              {...register('initialComplaint', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              placeholder="Keluhan pasien..."
              rows={3}
            />
            {errors.initialComplaint && (
              <span className="text-xs text-red-500">Keluhan wajib diisi</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Tanggal Kunjungan</label>
            <input
              type="date"
              {...register('visitDate', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            />
            {errors.visitDate && (
              <span className="text-xs text-red-500">Tanggal Kunjungan wajib diisi</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Tipe Pembayaran</label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="Umum"
                  {...register('paymentMethod', { required: true })}
                  className="text-primary-600 focus:ring-primary-500"
                  defaultChecked
                />
                <span className="ml-2 text-sm font-medium text-slate-700">Umum</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="BPJS"
                  {...register('paymentMethod', { required: true })}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm font-medium text-slate-700">BPJS</span>
              </label>
            </div>
            {errors.paymentMethod && (
              <span className="text-xs text-red-500">Tipe Pembayaran wajib dipilih</span>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button
              type="submit"
              className="bg-primary-600 text-white border-none shadow-md"
              disabled={createRegistration.isPending}
            >
              <FileSignature className="w-4 h-4 mr-2" />
              {createRegistration.isPending ? 'Mendaftarkan...' : 'Daftarkan Kunjungan'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default VisitModal;
