import React, { useState, useEffect } from 'react';
import { Search, Plus, User, FileText, Save, Eye, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';

import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Label from '../../components/element/Label';
import Modal from '../../components/element/Modal';
import Pagination from '../../components/fragment/Pagination';
import TableSkeleton from '../../components/fragment/TableSkeleton';
import Alert from '../../components/element/Alert';

import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import {
  usePatients,
  useCreatePatient,
  useUpdatePatient,
  useDeletePatient,
} from '../../hooks/usePatient';

const DataPasien = () => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: patients = [], isLoading, isError } = usePatients();
  const createPatientMutation = useCreatePatient();
  const updatePatientMutation = useUpdatePatient();
  const deletePatientMutation = useDeletePatient();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const filteredPatients = patients.filter(
    (p) =>
      p.nik?.includes(search) ||
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.noRm?.includes(search) ||
      p.medicalRecordNumber?.includes(search),
  );

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const currentData = filteredPatients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const handleOpenAddModal = () => {
    setEditingPatient(null);
    reset({ name: '', nik: '', phone: '', gender: '', bloodType: '', address: '', birthDate: '' });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (patient) => {
    setEditingPatient(patient);
    reset({
      name: patient.name,
      nik: patient.nik,
      phone: patient.phone || '',
      gender: patient.gender || '',
      bloodType: patient.bloodType || '',
      address: patient.address || '',
      birthDate: patient.birthDate ? patient.birthDate.split('T')[0] : '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data pasien ini?')) {
      deletePatientMutation.mutate(id);
    }
  };

  const onSubmit = (data) => {
    if (editingPatient) {
      updatePatientMutation.mutate(
        { id: editingPatient.id, data },
        {
          onSuccess: () => {
            setIsModalOpen(false);
            reset();
          },
        }
      );
    } else {
      createPatientMutation.mutate(data, {
        onSuccess: () => {
          setIsModalOpen(false);
          reset();
        },
      });
    }
  };

  const isSaving = createPatientMutation.isPending || updatePatientMutation.isPending;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Master Data Pasien
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Kelola data rekam medis dan informasi pasien.
          </p>
        </div>
        <Button
          className="flex items-center shadow-md hover:shadow-lg transition-all"
          onClick={handleOpenAddModal}
        >
          <Plus className="w-4 h-4 mr-2" /> Tambah Pasien Baru
        </Button>
      </div>

      {(createPatientMutation.isError || updatePatientMutation.isError || deletePatientMutation.isError) && (
        <Alert variant="error" className="shadow-md">
          Terjadi kesalahan saat memproses data. Silakan coba lagi.
        </Alert>
      )}

      {isError && (
        <Alert variant="error" className="shadow-md">
          Gagal mengambil data pasien dari server.
        </Alert>
      )}

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white/50">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                placeholder="Cari NIK, Nama, atau No. RM..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto min-h-100">
            {isLoading ? (
              <TableSkeleton rows={10} columns={5} />
            ) : (
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Pasien
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Kontak
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      L/P
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Gol. Darah
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white/40 divide-y divide-slate-100">
                  {currentData.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-8 text-center text-slate-500 font-medium">
                        Tidak ada data pasien yang ditemukan.
                      </td>
                    </tr>
                  ) : (
                    currentData.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="shrink-0 h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shadow-sm border border-slate-200">
                              <User className="w-5 h-5" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-bold text-slate-800">{p.name}</div>
                              <div className="text-xs font-medium text-slate-500 flex items-center mt-1">
                                <FileText className="w-3 h-3 mr-1 text-primary-500" />
                                RM: {p.noRm || p.medicalRecordNumber} | NIK: {p.nik}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-slate-700">{p.phone || '-'}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 rounded-md text-xs font-bold ${
                              p.gender === 'Laki_laki' || p.gender === 'L'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {p.gender === 'Laki_laki' || p.gender === 'L'
                              ? 'Laki-laki'
                              : 'Perempuan'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                            {p.bloodType || '-'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-2">
                            {user?.role === ROLES.ADMINISTRATOR && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-primary-600 border-primary-200 hover:bg-primary-50 hover:border-primary-300"
                                onClick={() => navigate(`/admin/pasien/${p.id}`)}
                              >
                                <Eye className="w-4 h-4 mr-1" /> Detail
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              className="shadow-sm"
                              onClick={() => handleOpenEditModal(p)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="shadow-sm text-rose-600 border-rose-200 hover:bg-rose-50 hover:border-rose-300"
                              onClick={() => handleDelete(p.id)}
                              disabled={deletePatientMutation.isPending}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>

          {!isLoading && filteredPatients.length > 0 && (
            <div className="p-4 border-t border-slate-100 bg-white/50">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </CardBody>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPatient ? 'Edit Pasien' : 'Tambah Pasien Baru'}
        size="md"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-4">
            <div>
              <Label required className="text-slate-700 font-bold mb-1.5 block">
                Nama Lengkap
              </Label>
              <input
                type="text"
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                placeholder="Masukkan nama..."
                {...register('name', { required: true })}
              />
              {errors.name && <span className="text-xs text-rose-500 mt-1 block">Nama wajib diisi</span>}
            </div>
            <div>
              <Label required className="text-slate-700 font-bold mb-1.5 block">
                NIK
              </Label>
              <input
                type="text"
                maxLength={16}
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                placeholder="16 digit NIK..."
                {...register('nik', { required: true, minLength: 16, maxLength: 16 })}
              />
              {errors.nik && <span className="text-xs text-rose-500 mt-1 block">NIK wajib 16 digit</span>}
            </div>
            <div>
              <Label required className="text-slate-700 font-bold mb-1.5 block">
                Tanggal Lahir
              </Label>
              <input
                type="date"
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                {...register('birthDate', { required: true })}
              />
              {errors.birthDate && <span className="text-xs text-rose-500 mt-1 block">Tanggal lahir wajib diisi</span>}
            </div>
            <div>
              <Label className="text-slate-700 font-bold mb-1.5 block">
                Nomor Telepon
              </Label>
              <input
                type="tel"
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                placeholder="08xxxxxxxxxx"
                {...register('phone')}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label required className="text-slate-700 font-bold mb-1.5 block">
                  Jenis Kelamin
                </Label>
                <select
                  className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  {...register('gender', { required: true })}
                >
                  <option value="">-- Pilih --</option>
                  <option value="Laki_laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
                {errors.gender && <span className="text-xs text-rose-500 mt-1 block">Wajib dipilih</span>}
              </div>
              <div>
                <Label className="text-slate-700 font-bold mb-1.5 block">Gol. Darah</Label>
                <select
                  className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  {...register('bloodType')}
                >
                  <option value="">-- Pilih --</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="AB">AB</option>
                  <option value="O">O</option>
                </select>
              </div>
            </div>
            <div>
              <Label className="text-slate-700 font-bold mb-1.5 block">
                Alamat
              </Label>
              <input
                type="text"
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                placeholder="Alamat pasien"
                {...register('address')}
              />
            </div>
          </div>
          <div className="pt-4 flex justify-end space-x-2 border-t border-slate-100 mt-6">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" className="flex items-center" isLoading={isSaving} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" /> Simpan
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DataPasien;
