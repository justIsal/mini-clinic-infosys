import React from 'react';
import { useForm } from 'react-hook-form';
import Modal from '../element/Modal';
import Button from '../element/Button';
import { useCreatePatient } from '../../hooks/usePatient';

const NewPatientModal = ({ isOpen, onClose, onSaveSuccess }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const createPatient = useCreatePatient();

  const onSubmit = (data) => {
    createPatient.mutate(data, {
      onSuccess: (res) => {
        reset();
        onClose();
        onSaveSuccess(res.data.data);
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tambah Pasien Baru" size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Nama Lengkap</label>
            <input
              type="text"
              {...register('name', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              placeholder="Masukkan nama..."
            />
            {errors.name && <span className="text-xs text-red-500">Nama wajib diisi</span>}
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">NIK</label>
            <input
              type="text"
              {...register('nik', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              placeholder="16 digit NIK..."
            />
            {errors.nik && <span className="text-xs text-red-500">NIK wajib diisi</span>}
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Tanggal Lahir</label>
            <input
              type="date"
              {...register('birthDate', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            />
            {errors.birthDate && (
              <span className="text-xs text-red-500">Tanggal Lahir wajib diisi</span>
            )}
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Jenis Kelamin</label>
            <select
              {...register('gender', { required: true })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              <option value="Laki_laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            {errors.gender && (
              <span className="text-xs text-red-500">Jenis kelamin wajib dipilih</span>
            )}
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">No HP</label>
            <input
              type="text"
              {...register('phone')}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              placeholder="08xxxxxxxxxx"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Alamat</label>
            <input
              type="text"
              {...register('address')}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              placeholder="Alamat pasien"
            />
          </div>
        </div>
        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button
            type="submit"
            className="bg-primary-600 text-white border-none shadow-md"
            disabled={createPatient.isPending}
          >
            {createPatient.isPending ? 'Menyimpan...' : 'Simpan & Lanjut Kunjungan'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default NewPatientModal;
