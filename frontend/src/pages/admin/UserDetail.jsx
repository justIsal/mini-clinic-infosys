import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, User, Mail, Shield, Building, Edit, Trash2 } from 'lucide-react';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Badge from '../../components/element/Badge';
import Skeleton from '../../components/element/Skeleton';
import { dummyUsers } from '../../dummyData/users';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      const foundUser = dummyUsers.find(u => u.id === id);
      setUser(foundUser);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [id]);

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
        <Card className="border-none shadow-xl bg-white/80"><CardBody><Skeleton className="h-64 w-full" /></CardBody></Card>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-700">Pengguna Tidak Ditemukan</h2>
        <Button className="mt-4" onClick={() => navigate('/admin/users')}>Kembali ke Kelola Pegawai</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/admin/users')}
            className="p-2 bg-white rounded-full shadow-sm hover:bg-slate-50 text-slate-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Detail Pegawai</h1>
            <p className="text-sm font-medium text-slate-500 mt-1">Informasi lengkap pengguna sistem.</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="shadow-sm">
            <Edit className="w-4 h-4 mr-2" /> Edit
          </Button>
          <Button variant="outline" className="text-rose-600 border-rose-200 hover:bg-rose-50 shadow-sm">
            <Trash2 className="w-4 h-4 mr-2" /> Hapus
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-primary-50 to-white flex items-center space-x-6">
            <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center border-4 border-white shadow-lg">
              <User className="w-12 h-12 text-primary-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
              <div className="flex items-center mt-2 space-x-3">
                <Badge variant={user.role === 'ADMINISTRATOR' ? 'danger' : user.role === 'DOKTER' ? 'success' : 'primary'}>
                  {user.role}
                </Badge>
                <span className="text-sm font-medium text-slate-500 flex items-center">
                  <Mail className="w-4 h-4 mr-1" /> {user.email}
                </span>
              </div>
            </div>
          </div>
          
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Informasi Sistem</h3>
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-500 font-medium">ID Pengguna</span>
                    <span className="text-sm font-bold text-slate-800">{user.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-500 font-medium">Username</span>
                    <span className="text-sm font-bold text-slate-800">{user.username}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-500 font-medium">Status</span>
                    <span className="text-sm font-bold text-emerald-600">Aktif</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Informasi Kontak</h3>
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
                  <div className="flex items-center">
                    <Building className="w-5 h-5 text-slate-400 mr-3" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Cabang Penempatan</p>
                      <p className="text-sm font-bold text-slate-800">Klinik Pusat Utama</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-slate-400 mr-3" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Hak Akses</p>
                      <p className="text-sm font-bold text-slate-800">Full Access ({user.role})</p>
                    </div>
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
