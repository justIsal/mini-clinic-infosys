import React, { useState } from 'react';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Badge from '../../components/element/Badge';
import Label from '../../components/element/Label';
import Modal from '../../components/element/Modal';
import { Plus, Edit2, Trash2, Search, Save, Eye, AlertTriangle } from 'lucide-react';
import { ROLES } from '../../utils/constants';
import { useNavigate } from 'react-router';
import Pagination from '../../components/fragment/Pagination';
import TableSkeleton from '../../components/fragment/TableSkeleton';
import { useCreateUser, useDeleteUser, useUpdateUser, useUsers } from '../../hooks/useUsers';
import { toast } from '../../components/fragment/ToastContainer';

const KelolaUser = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState({ isOpen: false, userId: null });
  const [editingUser, setEditingUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const { data: users = [], isLoading } = useUsers();
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const itemsPerPage = 5;
  const passwordDefault = 'password123';

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    role: '',
    specialization: '',
  });

  const getRoleColor = (role) => {
    switch (role) {
      case ROLES.ADMINISTRATOR:
        return 'danger';
      case ROLES.DOKTER:
        return 'primary';
      case ROLES.PETUGAS:
        return 'warning';
      default:
        return 'gray';
    }
  };

  const handleOpenAddModal = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      username: '',
      role: '',
      specialization: '',
      password: passwordDefault,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      username: user.username,
      role: user.role,
      specialization: user.specialization || '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingUser) {
      updateMutation.mutate(
        {
          id: editingUser.id,
          data: formData,
        },
        {
          onSuccess: () => {
            setIsModalOpen(false);
            toast.success('Berhasil memperbarui data karyawan');
          },
        },
      );
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => {
          setIsModalOpen(false);
          toast.success('Berhasil menambahkan karyawan baru');
        },
      });
    }
  };

  const confirmDelete = (id) => {
    setDeleteConfirmation({ isOpen: true, userId: id });
  };

  const handleDelete = () => {
    if (deleteConfirmation.userId) {
      deleteMutation.mutate(deleteConfirmation.userId, {
        onSuccess: () => {
          setDeleteConfirmation({ isOpen: false, userId: null });
          toast.success('Berhasil menghapus karyawan');
        },
        onError: () => {
          setDeleteConfirmation({ isOpen: false, userId: null });
        }
      });
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.username?.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const currentData = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Master Data Karyawan
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Kelola akses dan data pengguna sistem
          </p>
        </div>
        <Button
          className="flex items-center shadow-md hover:shadow-lg transition-all"
          onClick={handleOpenAddModal}
        >
          <Plus className="w-5 h-5 mr-2" /> Tambah User Baru
        </Button>
      </div>

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white/50">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Cari user..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {isLoading ? (
              <TableSkeleton rows={5} columns={4} />
            ) : (
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Spesialisasi
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white/40 divide-y divide-slate-100">
                  {currentData.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-slate-500">
                        Tidak ada data user yang sesuai
                      </td>
                    </tr>
                  ) : (
                    currentData.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold shadow-sm">
                              {u.name.charAt(0)}
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-bold text-slate-800">{u.name}</div>
                              <div className="text-xs text-slate-500 font-medium">
                                @{u.username}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={getRoleColor(u.role)}>{u.role.replace('_', ' ')}</Badge>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-600">
                          {u.specialization || (
                            <span className="text-slate-400 italic">Tidak ada</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right space-x-2 flex justify-end">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-primary-600 border-primary-200 hover:bg-primary-50 rounded-lg"
                            onClick={() => navigate(`/admin/users/${u.id}`)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-slate-600 border-slate-200 hover:bg-slate-100 rounded-lg"
                            onClick={() => handleOpenEditModal(u)}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-rose-600 border-rose-200 hover:bg-rose-50 rounded-lg"
                            onClick={() => confirmDelete(u.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>

          {!isLoading && filteredUsers.length > 0 && (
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
        title={editingUser ? 'Edit Karyawan' : 'Tambah Karyawan Baru'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-4">
            <div>
              <Label required className="text-slate-700 font-bold mb-1.5 block">
                Nama Lengkap
              </Label>
              <input
                type="text"
                required
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <Label required className="text-slate-700 font-bold mb-1.5 block">
                Username
              </Label>
              <input
                type="text"
                required
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
            </div>
            <div>
              <Label required className="text-slate-700 font-bold mb-1.5 block">
                Role Akses
              </Label>
              <select
                required
                className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="">-- Pilih Role --</option>
                <option value={ROLES.ADMINISTRATOR}>Administrator</option>
                <option value={ROLES.DOKTER}>Dokter</option>
                <option value={ROLES.PETUGAS}>Petugas / Front Office</option>
              </select>
            </div>
            {formData.role === ROLES.DOKTER && (
              <div className="animate-in fade-in slide-in-from-top-2">
                <Label className="text-slate-700 font-bold mb-1.5 block">Spesialisasi</Label>
                <input
                  type="text"
                  placeholder="Contoh: Poli Umum"
                  className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                />
              </div>
            )}
          </div>
          <div className="pt-4 flex justify-end space-x-2 border-t border-slate-100 mt-6">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" className="flex items-center">
              <Save className="w-4 h-4 mr-2" /> Simpan
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={deleteConfirmation.isOpen}
        onClose={() => setDeleteConfirmation({ isOpen: false, userId: null })}
        title="Konfirmasi Hapus"
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-slate-700 font-medium">
                Apakah Anda yakin ingin menghapus pengguna ini?
              </p>
              <p className="text-sm text-slate-500 mt-2">
                Peringatan: Menghapus pengguna (seperti Dokter) yang sudah memiliki riwayat kunjungan atau data terkait tidak akan bisa dilakukan karena akan merusak integritas data.
              </p>
            </div>
          </div>
          <div className="pt-4 flex justify-end space-x-2 border-t border-slate-100 mt-6">
            <Button
              variant="outline"
              onClick={() => setDeleteConfirmation({ isOpen: false, userId: null })}
            >
              Batal
            </Button>
            <Button
              className="bg-rose-600 hover:bg-rose-700 text-white"
              onClick={handleDelete}
              isLoading={deleteMutation.isPending}
            >
              Ya, Hapus
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default KelolaUser;
