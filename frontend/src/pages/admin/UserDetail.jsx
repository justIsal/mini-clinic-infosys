import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, User, Shield, Building, Edit, Trash2 } from 'lucide-react';

import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Badge from '../../components/element/Badge';
import Skeleton from '../../components/element/Skeleton';

import { ROLES } from '../../utils/constants';
import { useDeleteUser, useUserById } from '../../hooks/useUsers';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: user, isLoading, error } = useUserById(id);

  const deleteMutation = useDeleteUser();

  const getRoleBadge = (role) => {
    switch (role) {
      case ROLES.ADMINISTRATOR:
        return 'danger';

      case ROLES.DOKTER:
        return 'success';

      case ROLES.PETUGAS:
        return 'warning';

      default:
        return 'gray';
    }
  };

  const handleDelete = () => {
    if (!window.confirm('Yakin ingin menghapus user ini?')) return;

    deleteMutation.mutate(id, {
      onSuccess: () => {
        navigate('/admin/users');
      },
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-10 w-10 rounded-full" />

          <div>
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>

        <Card className="border-none shadow-xl bg-white/80">
          <CardBody>
            <Skeleton className="h-72 w-full" />
          </CardBody>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-500">Gagal mengambil data user</h2>

        <Button className="mt-5" onClick={() => navigate('/admin/users')}>
          Kembali
        </Button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">User tidak ditemukan</h2>

        <Button className="mt-5" onClick={() => navigate('/admin/users')}>
          Kembali
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => navigate('/admin/users')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>

          <div>
            <h1 className="text-2xl font-bold">Detail User</h1>

            <p className="text-slate-500">Informasi lengkap pengguna</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/admin/users/${user.id}/edit`)}>
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>

          <Button
            variant="outline"
            className="text-red-600 border-red-300 hover:bg-red-50"
            disabled={deleteMutation.isPending}
            onClick={handleDelete}
          >
            <Trash2 className="w-4 h-4 mr-2" />

            {deleteMutation.isPending ? 'Menghapus...' : 'Hapus'}
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl bg-white">
        <CardBody className="p-0">
          <div className="flex items-center gap-6 p-8 bg-slate-50 border-b">
            <div className="w-24 h-24 rounded-full bg-blue-100 flex justify-center items-center">
              <User className="w-12 h-12 text-blue-600" />
            </div>

            <div>
              <h2 className="text-3xl font-bold">{user.name}</h2>

              <div className="flex gap-3 mt-3">
                <Badge variant={getRoleBadge(user.role)}>{user.role}</Badge>

                {user.specialization && <Badge variant="primary">{user.specialization}</Badge>}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div>
              <h3 className="font-semibold text-slate-500 mb-4 uppercase">Informasi Akun</h3>

              <div className="space-y-4 bg-slate-50 rounded-xl p-5">
                <div className="flex justify-between">
                  <span>ID</span>

                  <span className="font-semibold">{user.id}</span>
                </div>

                <div className="flex justify-between">
                  <span>Username</span>

                  <span className="font-semibold">{user.username}</span>
                </div>

                <div className="flex justify-between">
                  <span>Role</span>

                  <span className="font-semibold">{user.role}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-500 mb-4 uppercase">Informasi Profesi</h3>

              <div className="space-y-4 bg-slate-50 rounded-xl p-5">
                <div className="flex items-center">
                  <Shield className="w-5 h-5 mr-3 text-slate-500" />

                  <div>
                    <p className="text-xs text-slate-500">Hak Akses</p>

                    <p className="font-semibold">{user.role}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Building className="w-5 h-5 mr-3 text-slate-500" />

                  <div>
                    <p className="text-xs text-slate-500">Spesialisasi</p>

                    <p className="font-semibold">{user.specialization || '-'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default UserDetail;
